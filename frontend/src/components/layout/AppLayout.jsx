import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import useAuth from '../../hooks/useAuth';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

// Main authenticated layout combining Sidebar, Navbar, and page content
const AppLayout = () => {

    const { user } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-shell">

            <Sidebar
                user={user}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="app-main">
                <Navbar onToggleSidebar={() => setSidebarOpen(true)} />

                <main className="app-content">
                    <Outlet />
                </main>
            </div>

        </div>
    );
};

export default AppLayout;
