import { Card, Row, Col, Form, Button } from 'react-bootstrap';

import { LEAVE_TYPES, LEAVE_STATUSES, formatLeaveType } from '../../utils/leaveUtils';

// Reusable status and leave-type filter bar shared by Employee and Admin views
const LeaveFilterBar = ({
    statusFilter,
    typeFilter,
    onStatusChange,
    onTypeChange,
    onReset,
    disabled = false
}) => {

    const hasActiveFilters = Boolean(statusFilter || typeFilter);

    return (
        <Card className="corporate-card mb-4">
            <Card.Body className="p-3">
                <Row className="g-3 align-items-end">
                    <Col xs={12} sm={5} md={4}>
                        <Form.Group controlId="filterStatus">
                            <Form.Label className="small fw-semibold text-secondary mb-1">
                                Filter by Status
                            </Form.Label>
                            <Form.Select
                                size="sm"
                                value={statusFilter}
                                onChange={onStatusChange}
                                disabled={disabled}
                            >
                                <option value="">All Statuses</option>
                                {LEAVE_STATUSES.map((status) => (
                                    <option key={status} value={status}>
                                        {status.charAt(0) + status.slice(1).toLowerCase()}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>

                    <Col xs={12} sm={5} md={4}>
                        <Form.Group controlId="filterLeaveType">
                            <Form.Label className="small fw-semibold text-secondary mb-1">
                                Filter by Leave Type
                            </Form.Label>
                            <Form.Select
                                size="sm"
                                value={typeFilter}
                                onChange={onTypeChange}
                                disabled={disabled}
                            >
                                <option value="">All Leave Types</option>
                                {LEAVE_TYPES.map((type) => (
                                    <option key={type} value={type}>
                                        {formatLeaveType(type)}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>

                    <Col xs={12} sm={2} md={4} className="d-flex justify-content-md-end">
                        <Button
                            variant="light"
                            size="sm"
                            onClick={onReset}
                            disabled={!hasActiveFilters || disabled}
                            className="fw-semibold border"
                        >
                            Reset Filters
                        </Button>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
};

export default LeaveFilterBar;
