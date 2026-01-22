import api from "../apiClient";

export const registerApi = (data) => api.post(`/api/auth/register`, data);

export const loginApi = (data) => api.post(`/api/auth/login`, data);

export const changePasswordApi = (data) =>
  api.post(`/api/auth/change-password`, data);

export const logoutApi = () => api.get(`/api/auth/logout`);

export const forgotPasswordApi = (email) =>
  api.post(`/api/auth/forgot-password`, { email });

export const resetPasswordApi = (data) =>
  api.post(`/api/auth/reset-password`, data);
