import useAuth from '../../hooks/useAuth';
import { isAdmin } from '../../utils/roleUtils';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';

// Role-based dashboard wrapper
const Dashboard = () => {

    const { user } = useAuth();

    return isAdmin(user) ? <AdminDashboard /> : <EmployeeDashboard />;
};

export default Dashboard;
