
import axios, { type AxiosError, type AxiosInstance, type AxiosResponse } from "axios";
import Cookies from "js-cookie";


export const api: AxiosInstance = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_GATEWAY_URL?.replace(/\/$/, "")}/carbon-system`,
    timeout: 10_000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});


api.interceptors.request.use(
    (config) => {
        try {
            const token = Cookies.get("accessToken");
            config.headers = config.headers ?? {};

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            } else {
                delete (config.headers as any).Authorization;
            }



            if (!config.signal && typeof AbortController !== "undefined") {
                const controller = new AbortController();
                config.signal = controller.signal;
            }

            return config;
        } catch (err) {
            if (process.env.NODE_ENV !== "production") {
                console.warn("[axios:request] interceptor error:", err);
            }
            return config;
        }
    },
    (error) => Promise.reject(error)
);


api.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        let message = "Unknown error";
        let statusCode: number | null = null;
        let endpoint: string | undefined;

        if (axios.isCancel(error)) {
            message = "Request cancelled";
        } else if (error.response) {
            statusCode = error.response.status;
            endpoint = error.config?.url;
            message =
                (error.response.data as any)?.message ||
                error.message ||
                `HTTP ${statusCode}`;
        } else if (error.request) {
            message = "No response from server. Please check your connection.";
        } else {
            message = error.message;
        }

        const enhancedError = Object.assign(error, {
            name: "ApiError",
            message,
            statusCode,
            endpoint,
            isNetworkError: !error.response,
            isCanceled: axios.isCancel(error),
        });

        if (process.env.NODE_ENV !== "production") {
            console.warn("[axios:response] Error:", {
                statusCode,
                endpoint,
                message,
            });
        }

        return Promise.reject(enhancedError);
    }
);

export async function apiGet<T = unknown>(url: string, config = {}) {
    const res = await api.get<T>(url, config);
    return res.data;
}

export async function apiPost<T = unknown>(url: string, body?: any, config = {}) {
    const res = await api.post<T>(url, body, config);
    return res.data;
}

export async function apiPut<T = unknown>(url: string, body?: any, config = {}) {
    const res = await api.put<T>(url, body, config);
    return res.data;
}

export async function apiDelete<T = unknown>(url: string, config = {}) {
    const res = await api.delete<T>(url, config);
    return res.data;
}

export default api;
