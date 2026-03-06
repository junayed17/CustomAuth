import axios from "axios";

// TODO: Update this with your actual backend URL
const API_BASE_URL = "http://localhost:5000";
// const API_BASE_URL = "https://authentication-rho-ebon.vercel.app";

// Create axios instance with base URL
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    if (error.response?.status === 404) {
      window.location.href = "/error";
    }
    // return Promise.reject(error);
  },
);

const useAxios = () => {
  return axiosInstance;
};

export default useAxios;
export { axiosInstance, API_BASE_URL };
