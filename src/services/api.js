import axios from "axios";
import { clearSession, getToken } from "./session";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// An expired session sends the user back to the home page.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getToken()) {
      clearSession();
      window.location.assign("/");
    }
    return Promise.reject(error);
  }
);

export const errorMessage = (error, fallback) =>
  error.response?.data?.error || fallback;

export default api;
