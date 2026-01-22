import api from "../apiClient";

export const fetchAllCategories = () => api.get("/api/category");
export const fetchCategoryById = (id) => api.get(`/api/category/${id}`);
