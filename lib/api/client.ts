import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import Cookies from 'js-cookie';

export interface ApiClientConfig {
    baseURL: string;
    timeout?: number;
    cacheEnabled?: boolean;
    cacheTTL?: number;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}

interface QueuedRequest {
    resolve: (value: AxiosResponse) => void;
    reject: (error: any) => void;
    config: AxiosRequestConfig;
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

class APIClient {
    private static instance: APIClient;
    private axiosInstance: AxiosInstance;
    private isRefreshing = false;
    private failedQueue: QueuedRequest[] = [];
    private cache: CacheManager;
    private config: ApiClientConfig;

    private constructor(config: ApiClientConfig) {
        this.config = config;
        this.cache = new CacheManager(config.cacheTTL);
        this.axiosInstance = axios.create({
            baseURL: config.baseURL,
            timeout: config.timeout || 30000,
        });
        this.setupInterceptors();
    }

    public static getInstance(config?: ApiClientConfig) {
        if (!APIClient.instance) {
            if (!config) throw new Error('APIClient must be initialized with config on first call');
            APIClient.instance = new APIClient(config);
        }
        return APIClient.instance;
    }

    private setupInterceptors() {
        this.axiosInstance.interceptors.request.use(
            (config) => {
                const accessToken = this.getAccessToken();
                if (accessToken) {
                    config.headers = config.headers ?? {};
                    config.headers.Authorization = `Bearer ${accessToken}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        this.axiosInstance.interceptors.response.use(
            (response) => {
                if (this.config.cacheEnabled && response.config.method?.toLowerCase() === 'get') {
                    this.cache.set(response.config.method!, response.config.url || '', response.data, response.config.params);
                }
                return response;
            },
            async (error: AxiosError) => {
                const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
                if (error.response?.status === 401 && !originalRequest._retry) {
                    if (this.isRefreshing) {
                        return new Promise((resolve, reject) => {
                            this.failedQueue.push({ resolve, reject, config: originalRequest });
                        });
                    }
                    originalRequest._retry = true;
                    this.isRefreshing = true;

                    try {
                        const tokens = await this.refreshAccessToken();
                        this.processQueue(null, tokens.accessToken);
                        return this.axiosInstance(originalRequest);
                    } catch (refreshError) {
                        this.processQueue(refreshError, null);
                        this.handleAuthFailure();
                        return Promise.reject(refreshError);
                    } finally {
                        this.isRefreshing = false;
                    }
                }
                return Promise.reject(error);
            }
        );
    }

    private processQueue(error: any, token: string | null) {
        this.failedQueue.forEach(async ({ resolve, reject, config }) => {
            if (error) {
                reject(error);
            } else {
                if (token) {
                    config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
                }
                resolve(await this.axiosInstance(config));
            }
        });
        this.failedQueue = [];
    }

    private async refreshAccessToken(): Promise<AuthTokens> {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token available');

        const response = await axios.post(`${this.config.baseURL}/auth/refresh`, { refreshToken });
        const { accessToken, refreshToken: newRefreshToken } = response.data;
        this.setTokens({ accessToken, refreshToken: newRefreshToken });
        return { accessToken, refreshToken: newRefreshToken };
    }

    private handleAuthFailure() {
        this.clearTokens();
        this.cache.clear();
        if (typeof window !== 'undefined') window.location.href = '/login';
    }

    private getAccessToken() {
        return Cookies.get('accessToken') || null;
    }
    private getRefreshToken() {
        return Cookies.get('refreshToken') || null;
    }

    public setTokens(tokens: AuthTokens) {
        Cookies.set('accessToken', tokens.accessToken, {
            expires: 1,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        });
        Cookies.set('refreshToken', tokens.refreshToken, {
            expires: 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        });
    }

    public clearTokens() {
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
    }

    public clearCache() {
        this.cache.clear();
    }
    public clearCacheByPattern(pattern: string) {
        this.cache.clearByPattern(pattern);
    }

    public async get<T = any>(
        url: string,
        params?: any,
        config?: AxiosRequestConfig & { skipCache?: boolean }
    ): Promise<ApiResponse<T>> {
        try {
            if (this.config.cacheEnabled && !config?.skipCache) {
                const cached = this.cache.get('get', url, params);
                if (cached) return { data: cached, success: true, message: 'From cache' };
            }
            const response = await this.axiosInstance.get<T>(url, { ...config, params });
            return { data: response.data, success: true };
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    public async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            this.cache.clearByPattern(url.split('/')[1] || url);
            const response = await this.axiosInstance.post<T>(url, data, config);
            return { data: response.data, success: true };
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    public async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            this.cache.clearByPattern(url.split('/')[1] || url);
            const response = await this.axiosInstance.put<T>(url, data, config);
            return { data: response.data, success: true };
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    public async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            this.cache.clearByPattern(url.split('/')[1] || url);
            const response = await this.axiosInstance.delete<T>(url, config);
            return { data: response.data, success: true };
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    public cancelAllRequests() {
        this.failedQueue.forEach(({ reject }) => reject(new Error('Request cancelled')));
        this.failedQueue = [];
    }

    private handleError(error: any): ApiResponse<any> {
        let message = 'An unknown error occurred';
        if (axios.isAxiosError(error)) message = (error.response?.data as any)?.message || error.message;
        else if (error instanceof Error) message = error.message;
        return { data: null, success: false, message };
    }
}

export default APIClient;
