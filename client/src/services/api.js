import axios from 'axios';

const API = axios.create({
    baseURL: 'http://127.0.0.1:8000',
});

API.interceptors.request.use((config) => {
    // Never add token to auth endpoints
    if (config.url.includes('/auth/')) {
        return config;
    }

    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default API;