import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:3000';

export const axiosClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    console.log('Token being sent:', token ? 'Token exists' : 'No token');
    console.log('Request URL:', config.url);
    console.log('Request method:', config.method);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      toast.error('Session expired. Please login again.');
    } else if (error.response?.data?.message) {
      const message = Array.isArray(error.response.data.message)
        ? error.response.data.message.join(', ')
        : error.response.data.message;
      toast.error(message);
    }
    return Promise.reject(error);
  }
);