import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

// attach username header if present in localStorage
api.interceptors.request.use(config => {
  try {
    const username = JSON.parse(localStorage.getItem('vibe_user'))?.username;
    if (username) config.headers['x-username'] = username;
  } catch {}
  return config;
});

export default api;

