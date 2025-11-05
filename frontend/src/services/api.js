import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor para agregar token a las peticiones
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== AUTH API ==========
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/me', data),
  changePassword: (data) => api.put('/auth/password', data),
};

// ========== APPOINTMENTS API ==========
export const appointmentsAPI = {
  getAll: (params) => api.get('/appointments', { params }),
  getById: (id) => api.get(`/appointments/${id}`),
  getWeek: (params) => api.get('/appointments/week', { params }),
  create: (data) => api.post('/appointments', data),
  updateStatus: (id, data) => api.put(`/appointments/${id}/estado`, data),
  delete: (id) => api.delete(`/appointments/${id}`),
  cancelByToken: (token) => api.post(`/appointments/cancelar/${token}`),
  getAvailableSlots: (empleadoId, params) => 
    api.get(`/appointments/disponibilidad/${empleadoId}`, { params }),
};

// ========== SERVICES API ==========
export const servicesAPI = {
  getAll: (params) => api.get('/services', { params }),
  getById: (id) => api.get(`/services/${id}`),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
  getStats: () => api.get('/services/stats/all'),
};

// ========== CLIENTES API ==========
export const clientesAPI = {
  getAll: () => api.get('/clientes'),
  getById: (id) => api.get(`/clientes/${id}`),
  search: (params) => api.get('/clientes/buscar', { params }),
  update: (id, data) => api.put(`/clientes/${id}`, data),
  getHistory: (id) => api.get(`/clientes/${id}/historial`),
  getStats: () => api.get('/clientes/stats'),
};

// ========== DASHBOARD API ==========
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getTurnosDiarios: (params) => api.get('/dashboard/chart/turnos-diarios', { params }),
  getServiciosPopulares: () => api.get('/dashboard/chart/servicios-populares'),
  getIngresosMensuales: (params) => api.get('/dashboard/chart/ingresos-mensuales', { params }),
  getProximosTurnos: (params) => api.get('/dashboard/proximos-turnos', { params }),
};

// ========== EMPLEADOS API (Users) ==========
export const empleadosAPI = {
  getAll: () => api.get('/auth/usuarios'),
  getById: (id) => api.get(`/auth/usuarios/${id}`),
  create: (data) => api.post('/auth/register', data),
  update: (id, data) => api.put(`/auth/usuarios/${id}`, data),
  delete: (id) => api.delete(`/auth/usuarios/${id}`),
};

export default api;
