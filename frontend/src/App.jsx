import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import api from './api/axiosConfig';
import AppRouter from './routes/AppRouter';
import { fetchCurrentUser, expireSession } from './store/authSlice';

const App = () => {

    const dispatch = useDispatch();

    // Verify existing backend session on initial load
    useEffect(() => {
        dispatch(fetchCurrentUser());
    }, [dispatch]);

    // Redirect to login if session expires during protected API calls
    useEffect(() => {
        const interceptorId = api.interceptors.response.use(
            (response) => response,
            (error) => {
                const status = error.response?.status;
                const requestUrl = error.config?.url || '';

                if (
                    status === 401 &&
                    !requestUrl.includes('/auth/login') &&
                    !requestUrl.includes('/auth/me') &&
                    !requestUrl.includes('/auth/logout')
                ) {
                    dispatch(expireSession());
                }

                return Promise.reject(error);
            }
        );

        return () => {
            api.interceptors.response.eject(interceptorId);
        };
    }, [dispatch]);

    return (
        <AppRouter />
    );
};

export default App;
