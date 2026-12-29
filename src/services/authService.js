import api from "./api";

export const login = (credentials) => api.post("/auth/login", credentials);

export const signup = (userData) => api.post("/auth/signup", userData);

export const forgotPassword = (email) =>
  api.post("/auth/forgot-password", { email });

export const resetPassword = (token, newPassword) =>
  api.post(`/auth/reset-password/${encodeURIComponent(token)}`, { newPassword });
