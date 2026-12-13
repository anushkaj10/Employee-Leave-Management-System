import { useDispatch, useSelector } from 'react-redux';

import {
    loginUser,
    logoutUser,
    fetchCurrentUser,
    clearError
} from '../store/authSlice';

const useAuth = () => {

    const dispatch = useDispatch();

    const {
        user,
        isAuthenticated,
        loading,
        initialized,
        error
    } = useSelector((state) => state.auth);

    // Login
    const login = (credentials) => {
        return dispatch(loginUser(credentials)).unwrap();
    };

    // Logout
    const logout = () => {
        return dispatch(logoutUser()).unwrap();
    };

    // Check existing session
    const refreshUser = () => {
        return dispatch(fetchCurrentUser());
    };

    // Clear authentication errors
    const clearAuthError = () => {
        dispatch(clearError());
    };

    return {
        user,
        isAuthenticated,
        loading,
        initialized,
        error,
        login,
        logout,
        refreshUser,
        clearAuthError
    };
};

export default useAuth;