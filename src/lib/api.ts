import axios, { AxiosError, AxiosRequestConfig } from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器：添加租户上下文
apiClient.interceptors.request.use(
  (config) => {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 从租户 store 获取租户 ID
    const tenantId = localStorage.getItem('tenant_id')
    if (tenantId) {
      config.headers['X-Tenant-ID'] = tenantId
    }

    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器：统一错误处理
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token 过期，跳转登录
      localStorage.removeItem('access_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.get<any, T>(url, config),

  post: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.post<any, T>(url, data, config),

  put: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.put<any, T>(url, data, config),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.delete<any, T>(url, config),
}

// API 模块
export const knowledgeApi = {
  list: (params?: { page?: number; pageSize?: number; search?: string }) =>
    api.get('/knowledge/list', { params }),

  getById: (id: string) =>
    api.get(`/knowledge/${id}`),

  create: (data: { name: string; description?: string }) =>
    api.post('/knowledge', data),

  update: (id: string, data: Partial<{ name: string; description: string }>) =>
    api.put(`/knowledge/${id}`, data),

  delete: (id: string) =>
    api.delete(`/knowledge/${id}`),
}

export const chatApi = {
  send: (data: { message: string; sessionId?: string; knowledgeBaseId?: string; enableThinking?: boolean }) =>
    api.post('/chat/completions', data),
}

export const modelApi = {
  list: () => api.get('/model/list'),
  update: (id: string, data: any) => api.put(`/model/${id}`, data),
}