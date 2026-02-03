// src/services/api.js
import axios from 'axios';

// The URL where your backend server will run
const API_URL = process.env.REACT_APP_API_URL; //
const api = axios.create({
  baseURL: API_URL,
});

// Automatically add the JWT token to every request for authenticated users
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Authentication Routes ---
export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);

// --- Post & Feed Routes ---
export const fetchFeed = () => api.get('/posts');
export const createPost = (formData) => api.post('/posts', formData, {
  headers: { 'Content-Type': 'multipart/form-data' } // Important for images
});

// --- Social Features ---
export const likePost = (postId) => api.put(`/posts/${postId}/like`);
export const addComment = (postId, text) => api.post(`/posts/${postId}/comment`, { text });

export default api;