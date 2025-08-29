// api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// 🔹 Register
export const registerUser = (data) => API.post("register/", data);

// 🔹 Login
export const loginUser = (data) => API.post("login/", data);
// Get profile by user_id
export const getProfile = (userId) => API.get(`profile/${userId}/`);

// Update profile
export const updateProfile = (userId, data) =>
  API.put(`profile/${userId}/update/`, data);

export default API;
