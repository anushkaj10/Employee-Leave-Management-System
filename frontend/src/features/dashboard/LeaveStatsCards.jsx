import { Row, Col } from 'react-bootstrap';

// Displays Total, Pending, Approved and Rejected counts from real leave data
const LeaveStatsCards = ({ leaves = [] }) => {

    const totalCount = leaves.length;
    const pendingCount = leaves.filter((leave) => leave.status === 'PENDING').length;
    const approvedCount = leaves.filter((leave) => leave.status === 'APPROVED').length;
    const rejectedCount = leaves.filter((leave) => leave.status === 'REJECTED').length;

    const cards = [
        {
            key: 'total',
            label: 'Total Requests',
            value: totalCount,
            iconClass: 'total',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
            )
        },
        {
            key: 'pending',
            label: 'Pending',
            value: pendingCount,
            iconClass: 'pending',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                </svg>
            )
        },
        {
            key: 'approved',
            label: 'Approved',
            value: approvedCount,
            iconClass: 'approved',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            )
        },
        {
            key: 'rejected',
            label: 'Rejected',
            value: rejectedCount,
            iconClass: 'rejected',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
            )
        }
    ];

    return (
        <Row className="g-3 mb-4">
            {cards.map((card) => (
                <Col key={card.key} xs={12} sm={6} xl={3}>
                    <div className="stat-card d-flex align-items-center justify-content-between">
                        <div>
                            <div className="stat-label">{card.label}</div>
                            <div className="stat-value">{card.value}</div>
                        </div>

                        <div className={`stat-icon ${card.iconClass}`}>
                            {card.icon}
                        </div>
                    </div>
                </Col>
            ))}
        </Row>
    );
};

export default LeaveStatsCards;
