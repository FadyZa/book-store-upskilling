import api from "../apiClient";

export const fetchAllBooks = (page = 1, limit = 10) =>
  api.get(`/api/book?page=${page}&limit=${limit}`);
export const fetchbBookById = (id) => api.get(`/api/book/${id}`);
