import axios from 'axios';

/** Handles all communication between frontend & backend */
const api = axios.create({
  baseURL:  import.meta.env.VITE_API_URL || 'https://to-do-app-backend-ptau.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

//Interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;