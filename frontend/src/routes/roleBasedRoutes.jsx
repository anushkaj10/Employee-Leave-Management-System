import { Route } from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute';
import AppLayout from '../components/layout/AppLayout';
import Dashboard from '../features/dashboard/Dashboard';
import ApplyLeave from '../features/employee/ApplyLeave';
import MyLeaves from '../features/employee/MyLeaves';
import LeaveManager from '../features/admin/LeaveManager';
import { ROLES } from '../utils/roleUtils';

const roleBasedRoutes = (

    <>

        {/* Employee Routes */}

        <Route
            element={
                <ProtectedRoute allowedRoles={[ROLES.EMPLOYEE]} />
            }
        >

            <Route element={<AppLayout />}>
                <Route
                    path="/employee/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/employee/apply-leave"
                    element={<ApplyLeave />}
                />

                <Route
                    path="/employee/leaves"
                    element={<MyLeaves />}
                />
            </Route>

        </Route>

        {/* Admin Routes */}

        <Route
            element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]} />
            }
        >

            <Route element={<AppLayout />}>
                <Route
                    path="/admin/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/admin/leaves"
                    element={<LeaveManager />}
                />
            </Route>

        </Route>

    </>

);

export default roleBasedRoutes;
