import { useState, useEffect } from 'react';
import { Card, Button, Alert } from 'react-bootstrap';

import { getAllLeaves, updateLeaveStatus } from '../../api/adminApi';
import { formatDate, formatLeaveType, getLeaveDays } from '../../utils/leaveUtils';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import Toast from '../../components/common/Toast';
import StatusBadge from '../../components/common/StatusBadge';
import LeaveFilterBar from '../../components/common/LeaveFilterBar';

// Admin leave management page to view, filter, approve, and reject employee leaves
const LeaveManager = () => {

    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Backend filter values
    const [statusFilter, setStatusFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState('');

    // Approval / rejection confirmation state
    const [pendingAction, setPendingAction] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    const [toast, setToast] = useState({
        show: false,
        message: '',
        variant: 'success'
    });

    // Fetch all leaves whenever status or leave-type filter changes
    useEffect(() => {
        let isMounted = true;

        const loadLeaves = async () => {
            try {
                const response = await getAllLeaves(statusFilter, typeFilter);

                if (isMounted) {
                    setLeaves(response.data || []);
                    setError('');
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

        loadLeaves();

        return () => {
            isMounted = false;
        };
    }, [statusFilter, typeFilter]);

    // Manual refresh keeping active filters
    const refreshLeaves = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await getAllLeaves(statusFilter, typeFilter);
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

    const handleStatusChange = (event) => {
        setLoading(true);
        setError('');
        setStatusFilter(event.target.value);
    };

    const handleTypeChange = (event) => {
        setLoading(true);
        setError('');
        setTypeFilter(event.target.value);
    };

    const handleResetFilters = () => {
        if (!statusFilter && !typeFilter) {
            return;
        }
        setLoading(true);
        setError('');
        setStatusFilter('');
        setTypeFilter('');
    };

    // Approve or reject selected pending leave request
    const handleConfirmStatusUpdate = async () => {
        if (!pendingAction || actionLoading) {
            return;
        }

        const { leave, targetStatus } = pendingAction;

        try {
            setActionLoading(true);

            await updateLeaveStatus(leave.id, targetStatus);

            setPendingAction(null);
            setToast({
                show: true,
                message:
                    targetStatus === 'APPROVED'
                        ? 'Leave request approved successfully.'
                        : 'Leave request rejected successfully.',
                variant: 'success'
            });

            await refreshLeaves();

        } catch (err) {
            setPendingAction(null);
            setToast({
                show: true,
                message:
                    err.response?.data?.error ||
                    err.response?.data?.message ||
                    'Unable to update leave status.',
                variant: 'danger'
            });
        } finally {
            setActionLoading(false);
        }
    };

    const sortedLeaves = [...leaves].sort((a, b) => b.id - a.id);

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
            label: 'Duration',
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
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => {
                if (row.status !== 'PENDING') {
                    return <span className="text-muted small">Processed</span>;
                }

                return (
                    <div className="d-flex gap-2">
                        <Button
                            variant="outline-success"
                            size="sm"
                            disabled={actionLoading}
                            onClick={() =>
                                setPendingAction({
                                    leave: row,
                                    targetStatus: 'APPROVED'
                                })
                            }
                        >
                            Approve
                        </Button>

                        <Button
                            variant="outline-danger"
                            size="sm"
                            disabled={actionLoading}
                            onClick={() =>
                                setPendingAction({
                                    leave: row,
                                    targetStatus: 'REJECTED'
                                })
                            }
                        >
                            Reject
                        </Button>
                    </div>
                );
            }
        }
    ];

    const hasActiveFilters = Boolean(statusFilter || typeFilter);
    const isApproving = pendingAction?.targetStatus === 'APPROVED';

    return (
        <div>

            {/* Page Header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h2 className="fs-4 fw-bold text-dark mb-1">
                        Manage Leave Requests
                    </h2>
                    <p className="text-muted small mb-0">
                        Review, filter, approve, or reject employee leave applications.
                    </p>
                </div>

                <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={refreshLeaves}
                    disabled={loading || actionLoading}
                    className="fw-semibold"
                >
                    Refresh
                </Button>
            </div>

            {/* Filter Bar */}
            <LeaveFilterBar
                statusFilter={statusFilter}
                typeFilter={typeFilter}
                onStatusChange={handleStatusChange}
                onTypeChange={handleTypeChange}
                onReset={handleResetFilters}
                disabled={loading || actionLoading}
            />

            {/* Error State */}
            {error && (
                <Alert variant="danger" className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <span>{error}</span>
                    <Button variant="outline-danger" size="sm" onClick={refreshLeaves}>
                        Retry
                    </Button>
                </Alert>
            )}

            {/* Leave Requests Table */}
            <Card className="corporate-card overflow-hidden">
                <Card.Header className="bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0 text-dark">
                        All Employee Leave Requests
                    </h5>
                    <span className="small text-muted">
                        {sortedLeaves.length} {sortedLeaves.length === 1 ? 'record' : 'records'}
                    </span>
                </Card.Header>

                <Card.Body className="p-0">
                    <Table
                        columns={columns}
                        data={sortedLeaves}
                        loading={loading}
                        emptyMessage={
                            hasActiveFilters
                                ? 'No leave requests match the selected filters.'
                                : 'No employee leave requests have been submitted yet.'
                        }
                    />
                </Card.Body>
            </Card>

            {/* Approve / Reject Confirmation Modal */}
            <Modal
                show={Boolean(pendingAction)}
                title={isApproving ? 'Approve Leave Request' : 'Reject Leave Request'}
                message={
                    pendingAction
                        ? `Are you sure you want to ${isApproving ? 'approve' : 'reject'} ${pendingAction.leave.employeeName}'s ${formatLeaveType(pendingAction.leave.leaveType)} request from ${formatDate(pendingAction.leave.startDate)} to ${formatDate(pendingAction.leave.endDate)}?`
                        : ''
                }
                confirmText={isApproving ? 'Approve Leave' : 'Reject Leave'}
                cancelText="Cancel"
                confirmVariant={isApproving ? 'success' : 'danger'}
                loading={actionLoading}
                onConfirm={handleConfirmStatusUpdate}
                onCancel={() => setPendingAction(null)}
            />

            {/* Toast Notification */}
            <Toast
                show={toast.show}
                message={toast.message}
                variant={toast.variant}
                onClose={() => setToast({ ...toast, show: false })}
            />

        </div>
    );
};

export default LeaveManager;
