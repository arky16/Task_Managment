import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8081",
    withCredentials: true,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    console.log("Token from localStorage: ", token);

    const isAuthRoute = config.url === "/auth/login"|| config.url=== "/auth/register";

    if (token && !isAuthRoute){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) =>response,
    (error)=>{
        if (error.response?.status === 401){
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;