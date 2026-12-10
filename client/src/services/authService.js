import { apiClient } from "@/services/apiClient";

export const login = (data) => apiClient.post("/auth/login", data);
export const register = (data) => apiClient.post("/auth/signup", data);
export const logout = () => apiClient.post("/auth/logout");
export const refreshToken = () => apiClient.post("/auth/refresh-token");
export const getCsrfToken = () => apiClient.get("/auth/csrf-token");

//instant auth check
export const getMyProfile = () => apiClient.get("/users/profiles/me");

export const forgotPassword = (data) => apiClient.post("/auth/forgot-password", data);
export const resetPassword = (data) => apiClient.post("/auth/reset-password", data);
