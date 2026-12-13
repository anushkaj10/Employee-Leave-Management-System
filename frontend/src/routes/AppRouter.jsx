import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import Loader from '../components/common/Loader';
import Login from '../features/auth/Login';
import Signup from '../features/auth/Signup';
import roleBasedRoutes from './roleBasedRoutes';

import useAuth from '../hooks/useAuth';
import { getDashboardPath } from '../utils/roleUtils';

const AppRouter = () => {

    const {
        user,
        isAuthenticated,
        initialized
    } = useAuth();

    if (!initialized) {

        return <Loader fullPage text="Checking session..." />;
    }

    const homePath = isAuthenticated
        ? getDashboardPath(user)
        : '/login';

    if (isAuthenticated && homePath === '/login') {
        return (
            <div className="text-center p-5">
                Unable to identify your user role.
            </div>
        );
    }

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to={homePath} replace />}
                />

                <Route
                    path="/login"
                    element={
                        isAuthenticated
                            ? <Navigate to={homePath} replace />
                            : <Login />
                    }
                />

                <Route
                    path="/signup"
                    element={
                        isAuthenticated
                            ? <Navigate to={homePath} replace />
                            : <Signup />
                    }
                />

                {roleBasedRoutes}

                <Route
                    path="*"
                    element={<Navigate to={homePath} replace />}
                />

            </Routes>

        </BrowserRouter>
    );
};

export default AppRouter;