import api from "../api/axios";

export const getCars = (params = {}) => api.get("/cars", { params });
export const getCar = (id) => api.get(`/cars/${id}`);