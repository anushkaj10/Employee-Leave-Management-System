// Coloured pill badge for leave request status (PENDING, APPROVED, REJECTED)
const StatusBadge = ({ status }) => {

    const statusConfig = {
        PENDING: {
            label: 'Pending',
            className: 'status-badge status-pending'
        },
        APPROVED: {
            label: 'Approved',
            className: 'status-badge status-approved'
        },
        REJECTED: {
            label: 'Rejected',
            className: 'status-badge status-rejected'
        }
    };

    const current = statusConfig[status] || {
        label: status || 'Unknown',
        className: 'status-badge status-pending'
    };

    return (
        <span className={current.className}>
            <span className="status-dot" />
            {current.label}
        </span>
    );
};

export default StatusBadge;
