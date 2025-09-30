import axios from "axios";
import { refreshAccessToken } from "./refresh.jsx";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

// Attach access token to headers
API.interceptors.request.use(config => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle expired access token
API.interceptors.response.use(
  res => res,
  async err => {
    const originalRequest = err.config;

    if (err.response && err.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const newToken = await refreshAccessToken();
      if (newToken) {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return API(originalRequest);
      }
    }

    return Promise.reject(err);
  }
);

export default API;
