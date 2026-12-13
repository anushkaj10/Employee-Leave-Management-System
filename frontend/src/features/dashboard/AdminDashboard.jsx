import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Alert, Button } from 'react-bootstrap';

import useAuth from '../../hooks/useAuth';
import { getAllLeaves } from '../../api/adminApi';
import { formatDate, formatLeaveType, getLeaveDays } from '../../utils/leaveUtils';
import Table from '../../components/common/Table';
import Loader from '../../components/common/Loader';
import StatusBadge from '../../components/common/StatusBadge';
import LeaveStatsCards from './LeaveStatsCards';

// Admin dashboard displaying organization-wide leave statistics and recent requests
const AdminDashboard = () => {

    const navigate = useNavigate();
    const { user } = useAuth();

    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all employee leave requests (for Refresh / Retry buttons)
    const fetchAllLeaves = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await getAllLeaves();
            setLeaves(response.data || []);

        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Unable to load leave requests.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const loadInitialLeaves = async () => {
            try {
                const response = await getAllLeaves();
                if (isMounted) {
                    setLeaves(response.data || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.error ||
                        err.response?.data?.message ||
                        'Unable to load leave requests.'
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadInitialLeaves();

        return () => {
            isMounted = false;
        };
    }, []);

    // Show the 5 most recent leave requests across employees
    const recentLeaves = [...leaves]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    const columns = [
        {
            key: 'employeeName',
            label: 'Employee',
            render: (row) => (
                <div>
                    <div className="fw-semibold text-dark">{row.employeeName}</div>
                    <div className="small text-muted">{row.employeeEmail}</div>
                </div>
            )
        },
        {
            key: 'leaveType',
            label: 'Leave Type',
            render: (row) => (
                <span className="leave-type-pill">
                    {formatLeaveType(row.leaveType)}
                </span>
            )
        },
        {
            key: 'startDate',
            label: 'Start Date',
            render: (row) => formatDate(row.startDate)
        },
        {
            key: 'endDate',
            label: 'End Date',
            render: (row) => formatDate(row.endDate)
        },
        {
            key: 'days',
            label: 'Days',
            render: (row) => {
                const days = getLeaveDays(row.startDate, row.endDate);
                return `${days} ${days === 1 ? 'day' : 'days'}`;
            }
        },
        {
            key: 'reason',
            label: 'Reason',
            render: (row) => (
                <div className="reason-cell">{row.reason}</div>
            )
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => <StatusBadge status={row.status} />
        }
    ];

    return (
        <div>

            {/* Welcome Banner */}
            <div className="dashboard-welcome mb-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div>
                    <h2 className="fs-4 fw-bold mb-1">
                        Welcome back, {user?.name || 'Admin'}!
                    </h2>
                    <p className="mb-0 small">
                        Monitor organization-wide employee leave requests and approval counts.
                    </p>
                </div>

                <div className="d-flex flex-wrap gap-2">
                    <Button
                        variant="outline-light"
                        size="sm"
                        onClick={fetchAllLeaves}
                        disabled={loading}
                        className="fw-semibold"
                    >
                        Refresh
                    </Button>

                    <Button
                        variant="light"
                        size="sm"
                        onClick={() => navigate('/admin/leaves')}
                        className="fw-semibold text-dark"
                    >
                        Manage Leaves
                    </Button>
                </div>
            </div>

            {loading ? (
                <Card className="corporate-card">
                    <Loader text="Loading leave statistics..." />
                </Card>
            ) : error ? (
                <Alert variant="danger" className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <span>{error}</span>
                    <Button variant="outline-danger" size="sm" onClick={fetchAllLeaves}>
                        Retry
                    </Button>
                </Alert>
            ) : (
                <>
                    <LeaveStatsCards leaves={leaves} />

                    <Card className="corporate-card overflow-hidden">
                        <Card.Header className="bg-white border-bottom py-3 px-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
                            <div>
                                <h5 className="fw-bold mb-0 text-dark">
                                    Recent Employee Leave Requests
                                </h5>
                                <small className="text-muted">
                                    Showing latest {recentLeaves.length} {recentLeaves.length === 1 ? 'request' : 'requests'}
                                </small>
                            </div>

                            <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => navigate('/admin/leaves')}
                                className="fw-semibold"
                            >
                                View All
                            </Button>
                        </Card.Header>

                        <Card.Body className="p-0">
                            <Table
                                columns={columns}
                                data={recentLeaves}
                                emptyMessage="No leave requests have been submitted yet."
                            />
                        </Card.Body>
                    </Card>
                </>
            )}

        </div>
    );
};

export default AdminDashboard;
