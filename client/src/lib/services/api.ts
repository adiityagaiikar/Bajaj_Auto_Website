import api from '@/lib/api';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const apiService = {
  get: <T>(url: string) => api.get<ApiResponse<T>>(url).then((r) => r.data),
  post: <T>(url: string, data?: unknown) =>
    api.post<ApiResponse<T>>(url, data).then((r) => r.data),
  put: <T>(url: string, data?: unknown) =>
    api.put<ApiResponse<T>>(url, data).then((r) => r.data),
  patch: <T>(url: string, data?: unknown) =>
    api.patch<ApiResponse<T>>(url, data).then((r) => r.data),
  delete: <T>(url: string) => api.delete<ApiResponse<T>>(url).then((r) => r.data),
};

export default apiService;
