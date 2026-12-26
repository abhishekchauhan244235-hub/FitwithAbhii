import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
const configuredApiUrl = (API_URL || "").replace(/\/+$/, "");
const API_BASE_URL = configuredApiUrl.endsWith("/api")
  ? configuredApiUrl
  : `${configuredApiUrl}/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("fitwithabhi_token");
  let guestId = localStorage.getItem("fitwithabhi_guest_id");
  if (!guestId) {
    guestId = typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `guest-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem("fitwithabhi_guest_id", guestId);
  }
  config.headers["x-guest-id"] = guestId;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiUnavailable = error.code === "ERR_NETWORK" && !error.response;
    const message =
      error.response?.data?.message ||
      (apiUnavailable
        ? "Can't reach the API. Start the backend with npm run dev:backend and check the API URL and CORS settings."
        : "") ||
      error.message ||
      "An unexpected network error occurred.";
    const requestError = new Error(message);
    requestError.status = error.response?.status;
    return Promise.reject(requestError);
  }
);

export const checkHealth = async () => {
  const { data } = await api.get("/health");
  return data;
};

export default api;
