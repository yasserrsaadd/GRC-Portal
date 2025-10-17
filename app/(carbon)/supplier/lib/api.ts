
import axios from "axios";
import Cookies from "js-cookie";

export const token = Cookies.get("accessToken");

export const api = axios.create({
    baseURL: "https://apigetaway-staging.sustaingrc.com/carbon-system/",
    timeout: 10_000,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
});
