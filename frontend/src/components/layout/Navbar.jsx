import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Spinner } from 'react-bootstrap';

import useAuth from '../../hooks/useAuth';
import { isAdmin } from '../../utils/roleUtils';
import Toast from '../common/Toast';

// Extract 1-2 uppercase initials from user name
const getInitials = (name) => {
    if (!name) {
        return 'U';
    }

    const parts = name.trim().split(/\s+/);

    if (parts.length === 1) {
        return parts[0].charAt(0).toUpperCase();
    }

    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

// Responsive white top navbar with sidebar toggle, user profile chip and logout
const Navbar = ({ onToggleSidebar }) => {

    const navigate = useNavigate();
    const { user, logout, loading } = useAuth();
    const [logoutError, setLogoutError] = useState('');

    const adminUser = isAdmin(user);

    const handleLogout = async () => {
        try {
            await logout();

            navigate('/login', {
                replace: true
            });
        } catch {
            setLogoutError('Logout failed. Please try again.');
        }
    };

    return (
        <>
            <header className="app-navbar">

                <div className="navbar-left">
                    <button
                        type="button"
                        className="navbar-menu-btn"
                        onClick={onToggleSidebar}
                        aria-label="Open navigation menu"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>

                    <div>
                        <h1 className="navbar-title">
                            {adminUser ? 'Admin Workspace' : 'Employee Workspace'}
                        </h1>
                        <p className="navbar-subtitle d-none d-sm-block">
                            Employee Leave Management System
                        </p>
                    </div>
                </div>

                <div className="navbar-right">
                    <div className="navbar-user-chip">
                        <div className="navbar-avatar">
                            {getInitials(user?.name)}
                        </div>

                        <div className="navbar-user-meta">
                            <span className="navbar-user-name">
                                {user?.name}
                            </span>
                            <span className={`navbar-role-pill ${adminUser ? 'admin' : 'employee'}`}>
                                {user?.role}
                            </span>
                        </div>
                    </div>

                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={handleLogout}
                        disabled={loading}
                        className="d-flex align-items-center gap-1 fw-semibold"
                    >
                        {loading ? (
                            <Spinner size="sm" />
                        ) : (
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                        )}
                        <span>{loading ? 'Signing out...' : 'Logout'}</span>
                    </Button>
                </div>

            </header>

            <Toast
                show={!!logoutError}
                message={logoutError}
                variant="danger"
                onClose={() => setLogoutError('')}
            />
        </>
    );
};

export default Navbar;
