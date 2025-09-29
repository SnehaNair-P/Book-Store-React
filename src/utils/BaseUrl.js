
import axios from "axios";

const api = axios.create({
    baseURL: ["http://localhost:4000/api",
    "book-store-backend-brown-two.vercel.app"], // backend base URL
    withCredentials: true,                 // include cookies if needed
});

// Optional: request interceptor
api.interceptors.request.use(
    function (config) {
        // you can modify headers here if needed
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);

export default api;
