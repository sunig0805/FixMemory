import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL ||
        "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const getErrors = () =>
    API.get("/errors");

export const addError = (data) =>
    API.post("/errors", data);

export const updateError = (id, data) =>
    API.put(`/errors/${id}`, data);

export const deleteError = (id) =>
    API.delete(`/errors/${id}`);

export const searchErrors = (query) =>
    API.get("/errors/search", {
        params: { q: query }
    });

export const addAttempt = (id, data) =>
    API.post(`/errors/${id}/attempts`, data);

export const recordRecurrence = (id, reuseTime) =>
    API.post(`/errors/${id}/recurrence`, {
        reuseTime
    });

export const getStats = () =>
    API.get("/errors/stats");

export default API;