import api from './axiosConfig';

// Register new employee
export const register = (userData) => {
    return api.post('/auth/register', userData);
};

// Login user
export const login = (credentials) => {
    return api.post('/auth/login', credentials);
};

// Get currently logged-in user
export const getCurrentUser = () => {
    return api.get('/auth/me');
};

// Logout user
export const logout = () => {
    return api.post('/auth/logout');
};