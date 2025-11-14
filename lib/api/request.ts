import type { AxiosRequestConfig } from 'axios';
import axios, { type AxiosError, type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';
import envConfig from '../../config';

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  cacheEnabled?: boolean;
  cacheTTL?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

// Extended config to support skipping auth checks
export interface ExtendedAxiosRequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean; // Skip adding auth token to request
  skipAuthRefresh?: boolean; // Skip token refresh on 401
  _retry?: boolean; // Internal flag for retry logic
}

interface QueuedRequest {
  resolve: (value: AxiosResponse) => void;
  reject: (error: any) => void;
  config: ExtendedAxiosRequestConfig;
}

interface CacheEntry {
  data: any;
  timestamp: number;
  ttl: number;
}

export interface ApiResponse<T = any> {
  data: T | null;
  success: boolean;
  message?: string;
}

class CacheManager {
  private cache = new Map<string, CacheEntry>();
  private defaultTTL: number;

  constructor(defaultTTL = 5 * 60 * 1000) {
    this.defaultTTL = defaultTTL;
  }

  private key(method: string, url: string, params?: any) {
    const paramString = params ? JSON.stringify(params) : '';
    return `${method.toUpperCase()}:${url}:${paramString}`;
  }

  get(method: string, url: string, params?: any) {
    const entry = this.cache.get(this.key(method, url, params));
    if (!entry) return null;
    const now = Date.now();
    if (now - entry.timestamp > entry.ttl) {
      this.cache.delete(this.key(method, url, params));
      return null;
    }
    return entry.data;
  }

  set(method: string, url: string, data: any, params?: any, ttl?: number) {
    const entry: CacheEntry = {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL,
    };
    this.cache.set(this.key(method, url, params), entry);
  }

  clear() {
    this.cache.clear();
  }

  clearByPattern(pattern: string) {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) this.cache.delete(key);
    }
  }
}

function getInstance(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  
  descriptor.value = async function(...args: any[]) {
    console.log(envConfig.GATEWAY_URL);
    const config = {
      baseURL: envConfig.GATEWAY_URL || '',
      cacheEnabled: true,
      cacheTTL: 1000 * 60 * 2, // 2 minutes
      timeout: 30000,
    };
    
    if (!Request.instance) {
      Request.instance = new Request(config);
    }
    
    return originalMethod.apply(this, args);
  };
  
  return descriptor;
}

export class Request {
  public static instance: Request;
  private static axiosInstance: AxiosInstance;
  private static isRefreshing = false;
  private static failedQueue: QueuedRequest[] = [];
  private static cache: CacheManager;
  private static config: ApiClientConfig;

  constructor(config: ApiClientConfig) {
    Request.config = config;
    Request.cache = new CacheManager(config.cacheTTL);
    Request.axiosInstance = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 30000,
      // withCredentials: true,
    });
    Request.setupInterceptors();
  }

  

  private static setupInterceptors() {
    Request.axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig & { skipAuth?: boolean }) => {
        // Skip adding auth token if skipAuth is true
        if (config.skipAuth) {
          return config;
        }
        
        const accessToken = Request.getAccessToken();
        if (accessToken) {
          config.headers = config.headers ?? {};
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    Request.axiosInstance.interceptors.response.use(
      (response) => {
        if (Request.config.cacheEnabled && response.config.method?.toLowerCase() === 'get') {
          Request.cache.set(
            response.config.method!,
            response.config.url || '',
            response.data,
            response.config.params,
          );
        }
        return response;
      },
      async (error: AxiosError) => {
        const originalRequest = error.config as ExtendedAxiosRequestConfig;
        
        // Skip token refresh if skipAuthRefresh is true or if already retried
        if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.skipAuthRefresh) {
          if (Request.isRefreshing) {
            return new Promise((resolve, reject) => {
              Request.failedQueue.push({ resolve, reject, config: originalRequest });
            });
          }
          originalRequest._retry = true;
          Request.isRefreshing = true;

          try {
            const tokens = await Request.refreshAccessToken();
            Request.processQueue(null, tokens.accessToken);
            return Request.axiosInstance(originalRequest);
          } catch (refreshError) {
            Request.processQueue(refreshError, null);
            Request.handleAuthFailure();
            return Promise.reject(refreshError);
          } finally {
            Request.isRefreshing = false;
          }
        }
        return Promise.reject(error);
      },
    );
  }

  private static processQueue(error: any, token: string | null) {
    Request.failedQueue.forEach(async ({ resolve, reject, config }: QueuedRequest) => {
      if (error) {
        reject(error);
      } else {
        if (token) {
          config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
        }
        try {
          const response = await Request.axiosInstance(config);
          resolve(response);
        } catch (err) {
          reject(err);
        }
      }
    });
    Request.failedQueue = [];
  }

  private static async refreshAccessToken(): Promise<AuthTokens> {
    const refreshToken = Request.getRefreshToken();
    if (!refreshToken) throw new Error('No refresh token available');

    const response = await axios.post(`${Request.config.baseURL}/auth/refresh`, { refreshToken });
    const { accessToken, refreshToken: newRefreshToken } = response.data;
    Request.setTokens({ accessToken, refreshToken: newRefreshToken });
    return { accessToken, refreshToken: newRefreshToken };
  }

  private static handleAuthFailure() {
    Request.clearTokens();
    Request.cache.clear();
    if (typeof window !== 'undefined') window.location.href = '/login';
  }

  private static getAccessToken() {
    return Cookies.get('accessToken') || null;
  }
  private static getRefreshToken() {
    return Cookies.get('refreshToken') || null;
  }

  public static setTokens(tokens: AuthTokens, rememberMe?: boolean) {
    const cookieOptions = {
      expires: rememberMe ? 7 : 1,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
    };

    Cookies.set('accessToken', tokens.accessToken, cookieOptions);
    
    if (tokens.refreshToken) {
      Cookies.set('refreshToken', tokens.refreshToken, {
        ...cookieOptions,
        expires: 30, // Refresh token lasts longer
      });
    }
  }

  public static clearTokens() {
    Cookies.remove('accessToken');
    Cookies.remove('refreshToken');
  }

  public static clearCache() {
    Request.cache.clear();
  }
  public static clearCacheByPattern(pattern: string) {
    Request.cache.clearByPattern(pattern);
  }
  @getInstance
  public static async get<T = any>(
    url: string,
    params?: any,
    config?: ExtendedAxiosRequestConfig & { skipCache?: boolean },
  ): Promise<ApiResponse<T>> {
    try {
      if (Request.config.cacheEnabled && !config?.skipCache) {
        const cached = Request.cache.get('get', url, params);
        if (cached) return { data: cached, success: true, message: 'From cache' };
      }
      const response = await Request.axiosInstance.get<T>(url, { ...config, params });
      return { data: response.data, success: true };
    } catch (error: any) {
      return Request.handleError(error);
    }
  }

  @getInstance
  public static async post<T = any>(
    url: string,
    data?: any,
    config?: ExtendedAxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      Request.cache.clearByPattern(url.split('/')[1] || url);
      const response = await Request.axiosInstance.post<T>(url, data, config);
      return { data: response.data, success: true };
    } catch (error: any) {
      return Request.handleError(error);
    }
  }

  @getInstance
  public static async put<T = any>(
    url: string,
    data?: any,
    config?: ExtendedAxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      Request.cache.clearByPattern(url.split('/')[1] || url);
      const response = await Request.axiosInstance.put<T>(url, data, config);
      return { data: response.data, success: true };
    } catch (error: any) {
      return Request.handleError(error);
    }
  }
  
  @getInstance
  public static async patch<T = any>(
    url: string,
    data?: any,
    config?: ExtendedAxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      Request.cache.clearByPattern(url.split('/')[1] || url);
      const response = await Request.axiosInstance.patch<T>(url, data, config);
      return { data: response.data, success: true };
    } catch (error: any) {
      return Request.handleError(error);
    }
  }

  @getInstance
  public static async delete<T = any>(url: string, config?: ExtendedAxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      Request.cache.clearByPattern(url.split('/')[1] || url);
      const response = await Request.axiosInstance.delete<T>(url, config);
      return { data: response.data, success: true };
    } catch (error: any) {
      return Request.handleError(error);
    }
  }

  public static cancelAllRequests() {
    Request.failedQueue.forEach(({ reject }) => reject(new Error('Request cancelled')));
    Request.failedQueue = [];
  }

  private static handleError(error: any): ApiResponse<any> {
    let message = 'An unknown error occurred';
    if (axios.isAxiosError(error))
      message = (error.response?.data as any)?.message || error.message;
    else if (error instanceof Error) message = error.message;
    return { data: null, success: false, message };
  }
}

export default Request;
