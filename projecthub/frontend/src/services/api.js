import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach Authorization Bearer token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('projecthub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for automatic error logging or token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
      // Only clear if on protected pages
      if (window.location.pathname !== '/login') {
        // localStorage.removeItem('projecthub_token');
        // localStorage.removeItem('projecthub_user');
      }
    }
    return Promise.reject(error);
  }
);

// Authentication Endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  googleLogin: (payload) => api.post('/auth/google', payload),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
  getMe: () => api.get('/auth/me'),
  updateProfile: (profile) => api.put('/auth/profile', profile),
};

// Projects Endpoints
export const projectsAPI = {
  getAll: (params) => api.get('/projects', { params }),
  getById: (id) => api.get(`/projects/${id}`),
  create: (projectData) => api.post('/projects', projectData),
  review: (id, reviewData) => api.post(`/projects/${id}/review`, reviewData),
  updateMilestones: (id, data) => api.patch(`/projects/${id}/milestones`, data),
};

// Dashboard Endpoints
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

// Teams Endpoints
export const teamsAPI = {
  getAll: () => api.get('/teams'),
  getById: (id) => api.get(`/teams/${id}`),
  addMember: (teamId, memberData) => api.post(`/teams/${teamId}/members`, memberData),
};

// Documents Endpoints
export const documentsAPI = {
  getAll: (params) => api.get('/documents', { params }),
  upload: (formData) => api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/documents/${id}`),
};

// Reviews Endpoints
export const reviewsAPI = {
  getAll: () => api.get('/reviews'),
};

// Notifications Endpoints
export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
};

export default api;
