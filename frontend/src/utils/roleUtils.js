// User roles
export const ROLES = {
    ADMIN: 'ADMIN',
    EMPLOYEE: 'EMPLOYEE'
};

// Check admin role
export const isAdmin = (user) => {
    return user?.role === ROLES.ADMIN;
};

// Check employee role
export const isEmployee = (user) => {
    return user?.role === ROLES.EMPLOYEE;
};

// Get dashboard path according to role
export const getDashboardPath = (user) => {

    if (isAdmin(user)) {
        return '/admin/dashboard';
    }

    if (isEmployee(user)) {
        return '/employee/dashboard';
    }

    return '/login';
};