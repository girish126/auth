// utils/refreshToken.js
import API from "./api";

export const refreshAccessToken = async () => {
  try {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return null;

    const res = await API.post("/auth/refresh", { refreshToken });
    const newAccessToken = res.data.accessToken;

    localStorage.setItem("accessToken", newAccessToken);
    return newAccessToken;
  } catch (err) {
    console.error("Refresh token failed:", err);
    return null;
  }
};
