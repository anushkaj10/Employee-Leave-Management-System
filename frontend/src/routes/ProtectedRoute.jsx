import { Navigate, Outlet } from 'react-router-dom';

import Loader from '../components/common/Loader';
import useAuth from '../hooks/useAuth';
import { getDashboardPath } from '../utils/roleUtils';

const ProtectedRoute = ({ allowedRoles }) => {

    const {
        user,
        isAuthenticated,
        initialized
    } = useAuth();

    // Wait for session verification
    if (!initialized) {

        return <Loader fullPage text="Checking session..." />;
    }

    // User is not logged in
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // User does not have required role
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return <Navigate to={getDashboardPath(user)} replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;