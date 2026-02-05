import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

// AUTH APIs
export const registerUser = (data) => API.post("/auth/register", data);

export const loginUser = (data) => API.post("/auth/login", data);

// TASK APIs
export const getTasks = (token) =>
  API.get("/tasks", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const createTask = (token, task) =>
  API.post("/tasks", task, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteTask = (token, id) =>
  API.delete(`/tasks/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
