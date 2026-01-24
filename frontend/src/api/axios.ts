// src/api/axios.ts
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api", 
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, 
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
    }
    return Promise.reject(err);
  },
);

export default API;
