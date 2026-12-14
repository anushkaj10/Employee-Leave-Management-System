import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, Button, Alert, Modal as BsModal } from 'react-bootstrap';

import { getMyLeaves, updateLeave, cancelLeave } from '../../api/leaveApi';
import {
    formatDate,
    formatLeaveType,
    getLeaveDays
} from '../../utils/leaveUtils';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import Toast from '../../components/common/Toast';
import StatusBadge from '../../components/common/StatusBadge';
import LeaveFilterBar from '../../components/common/LeaveFilterBar';
import LeaveForm from './LeaveForm';

// Employee leave history with filtering, editing, and cancellation of pending leaves
const MyLeaves = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Backend filter values
    const [statusFilter, setStatusFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState('');

    // Edit modal state
    const [editingLeave, setEditingLeave] = useState(null);
    const [editError, setEditError] = useState('');

    // Cancel confirmation modal state
    const [cancellingLeave, setCancellingLeave] = useState(null);
    const [cancelLoading, setCancelLoading] = useState(false);

    // Toast notification state (also shows redirect message after applying leave)
    const [toast, setToast] = useState(() => ({
        show: Boolean(location.state?.toastMessage),
        message: location.state?.toastMessage || '',
        variant: 'success'
    }));

    // Clear consumed navigation state so refreshing the page does not re-show the toast
    useEffect(() => {
        if (location.state?.toastMessage) {
            navigate(location.pathname, { replace: true, state: null });
        }
    }, [location.pathname, location.state, navigate]);

    // Load leaves whenever filters change
    useEffect(() => {
        let isMounted = true;

        const loadLeaves = async () => {
            try {
                const response = await getMyLeaves(statusFilter, typeFilter);

                if (isMounted) {
                    setLeaves(response.data || []);
                    setError('');
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.error ||
                        err.response?.data?.message ||
                        'Unable to load your leave history.'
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

            const response = await getMyLeaves(statusFilter, typeFilter);
            setLeaves(response.data || []);
        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Unable to load your leave history.'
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

    // Open edit modal for a pending leave
    const handleOpenEdit = (leave) => {
        setEditError('');
        setEditingLeave(leave);
    };

    // Submit updated pending leave
    const handleUpdateLeave = async (formData) => {
        if (!editingLeave) {
            return;
        }

        try {
            setEditError('');

            const payload = {
                leaveType: formData.leaveType,
                startDate: formData.startDate,
                endDate: formData.endDate,
                reason: formData.reason.trim()
            };

            await updateLeave(editingLeave.id, payload);

            setEditingLeave(null);
            setToast({
                show: true,
                message: 'Leave request updated successfully.',
                variant: 'success'
            });

            await refreshLeaves();

        } catch (err) {
            setEditError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Unable to update leave request.'
            );
        }
    };

    // Confirm and cancel a pending leave
    const handleConfirmCancel = async () => {
        if (!cancellingLeave) {
            return;
        }

        try {
            setCancelLoading(true);

            await cancelLeave(cancellingLeave.id);

            setCancellingLeave(null);
            setToast({
                show: true,
                message: 'Leave request cancelled successfully.',
                variant: 'success'
            });

            await refreshLeaves();

        } catch (err) {
            setCancellingLeave(null);
            setToast({
                show: true,
                message:
                    err.response?.data?.error ||
                    err.response?.data?.message ||
                    'Unable to cancel leave request.',
                variant: 'danger'
            });
        } finally {
            setCancelLoading(false);
        }
    };

    const sortedLeaves = [...leaves].sort((a, b) => b.id - a.id);

    const columns = [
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
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => {
                if (row.status !== 'PENDING') {
                    return <span className="text-muted small">Locked</span>;
                }

                return (
                    <div className="d-flex gap-2">
                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleOpenEdit(row)}
                        >
                            Edit
                        </Button>

                        <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => setCancellingLeave(row)}
                        >
                            Cancel
                        </Button>
                    </div>
                );
            }
        }
    ];

    const hasActiveFilters = Boolean(statusFilter || typeFilter);

    return (
        <div>

            {/* Page Header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h2 className="fs-4 fw-bold text-dark mb-1">
                        My Leave History
                    </h2>
                    <p className="text-muted small mb-0">
                        View, filter, edit, or cancel your submitted leave requests.
                    </p>
                </div>

                <div className="d-flex gap-2">
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={refreshLeaves}
                        disabled={loading}
                        className="fw-semibold"
                    >
                        Refresh
                    </Button>

                    <Button
                        size="sm"
                        className="btn-navy px-3"
                        onClick={() => navigate('/employee/apply-leave')}
                    >
                        + Apply Leave
                    </Button>
                </div>
            </div>

            {/* Filter Bar */}
            <LeaveFilterBar
                statusFilter={statusFilter}
                typeFilter={typeFilter}
                onStatusChange={handleStatusChange}
                onTypeChange={handleTypeChange}
                onReset={handleResetFilters}
                disabled={loading}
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

            {/* Leave History Table */}
            <Card className="corporate-card overflow-hidden">
                <Card.Header className="bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0 text-dark">
                        Leave Requests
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
                                : 'You have not applied for any leave yet.'
                        }
                    />
                </Card.Body>
            </Card>

            {/* Edit Pending Leave Modal */}
            <BsModal
                show={Boolean(editingLeave)}
                onHide={() => setEditingLeave(null)}
                centered
            >
                <BsModal.Header closeButton>
                    <BsModal.Title className="fs-5 fw-bold text-dark">
                        Edit Pending Leave
                    </BsModal.Title>
                </BsModal.Header>

                <BsModal.Body>
                    {editingLeave && (
                        <LeaveForm
                            key={editingLeave.id}
                            initialValues={{
                                leaveType: editingLeave.leaveType,
                                startDate: editingLeave.startDate,
                                endDate: editingLeave.endDate,
                                reason: editingLeave.reason
                            }}
                            onSubmit={handleUpdateLeave}
                            onCancel={() => setEditingLeave(null)}
                            submitLabel="Save Changes"
                            submittingLabel="Saving..."
                            errorMessage={editError}
                        />
                    )}
                </BsModal.Body>
            </BsModal>

            {/* Cancel Leave Confirmation Modal */}
            <Modal
                show={Boolean(cancellingLeave)}
                title="Cancel Leave Request"
                message={
                    cancellingLeave
                        ? `Are you sure you want to cancel your ${formatLeaveType(cancellingLeave.leaveType)} request from ${formatDate(cancellingLeave.startDate)} to ${formatDate(cancellingLeave.endDate)}?`
                        : ''
                }
                confirmText="Yes, Cancel Leave"
                cancelText="Keep Request"
                confirmVariant="danger"
                loading={cancelLoading}
                onConfirm={handleConfirmCancel}
                onCancel={() => setCancellingLeave(null)}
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

export default MyLeaves;
