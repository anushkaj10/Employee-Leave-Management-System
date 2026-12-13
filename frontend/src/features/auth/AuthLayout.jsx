// Shared split-screen layout for Login and Signup pages
const AuthLayout = ({ title, subtitle, children }) => {

    // Real system capabilities displayed on the corporate branding panel
    const features = [
        {
            id: 'apply',
            title: 'Streamlined Leave Requests',
            description: 'Apply for Sick, Casual, or Annual leave with clear dates and reasons.',
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
            )
        },
        {
            id: 'track',
            title: 'Live Request Tracking',
            description: 'Monitor Pending, Approved, and Rejected leave updates in one place.',
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            )
        },
        {
            id: 'roles',
            title: 'Role-Based HR Portal',
            description: 'Dedicated workspaces for Employees and HR Administrators.',
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
            )
        }
    ];

    return (
        <div className="auth-wrapper">

            {/* Left Corporate Branding Panel (Desktop) */}
            <aside className="auth-brand-panel">

                <div className="auth-brand-header">
                    <div className="auth-brand-badge">ELMS</div>
                    <div>
                        <p className="auth-brand-title">ELMS</p>
                        <p className="auth-brand-sub">Employee Leave Management System</p>
                    </div>
                </div>

                <div className="auth-brand-content">
                    <h1>Manage Workforce Leave With Clarity</h1>
                    <p>
                        A centralized corporate portal for submitting leave applications,
                        reviewing team requests, and maintaining transparent HR records.
                    </p>

                    <div className="auth-feature-list">
                        {features.map((item) => (
                            <div key={item.id} className="auth-feature-item">
                                <div className="auth-feature-icon">
                                    {item.icon}
                                </div>
                                <div>
                                    <h6>{item.title}</h6>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="auth-brand-footer">
                    ELMS &bull; Employee Leave Management System
                </div>

            </aside>

            {/* Right Form Panel */}
            <main className="auth-form-panel">

                <div className="auth-card">

                    {/* Compact Brand Header (Tablet & Mobile) */}
                    <div className="auth-mobile-brand">
                        <div className="auth-mobile-badge">ELMS</div>
                        <div>
                            <div className="fw-bold text-dark">ELMS</div>
                            <div className="small text-muted">Employee Leave Management System</div>
                        </div>
                    </div>

                    <h2 className="auth-card-title">{title}</h2>
                    <p className="auth-card-subtitle">{subtitle}</p>

                    {children}

                </div>

            </main>

        </div>
    );
};

export default AuthLayout;
