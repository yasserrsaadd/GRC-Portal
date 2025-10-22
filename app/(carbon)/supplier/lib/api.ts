import axios from "axios";
import Cookies from "js-cookie";

export const api = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_GATEWAY_URL}/carbon-system/`,
    timeout: 10_000,
    headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
    const token = Cookies.get("accessToken");
    config.headers = config.headers ?? {};
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        delete (config.headers as any).Authorization;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error?.response?.data?.message || error.message || "Unknown error";
        return Promise.reject(Object.assign(error, { message }));
    }
);
