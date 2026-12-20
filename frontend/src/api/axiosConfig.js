import axios from 'axios';

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL || ''}/api`,
    withCredentials: true,
    xsrfCookieName: null,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Automatically attach CSRF token to modifying requests
api.interceptors.request.use(async (config) => {

    const method = config.method?.toUpperCase();

    if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(method)) {

        const response = await api.get('/auth/csrf');

        config.headers['X-XSRF-TOKEN'] = response.data.token;
    }

    return config;
});

export default api;
