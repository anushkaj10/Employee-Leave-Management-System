import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Card, Button } from 'react-bootstrap';

import { applyLeave } from '../../api/leaveApi';
import Toast from '../../components/common/Toast';
import LeaveForm from './LeaveForm';

// Page for employees to submit a new leave application
const ApplyLeave = () => {

    const navigate = useNavigate();

    const [errorMessage, setErrorMessage] = useState('');
    const [toast, setToast] = useState({
        show: false,
        message: '',
        variant: 'danger'
    });

    // Submit new leave request to backend
    const handleApplyLeave = async (formData) => {
        try {
            setErrorMessage('');

            const payload = {
                leaveType: formData.leaveType,
                startDate: formData.startDate,
                endDate: formData.endDate,
                reason: formData.reason.trim()
            };

            await applyLeave(payload);

            navigate('/employee/leaves', {
                replace: true,
                state: {
                    toastMessage: 'Leave request submitted successfully.'
                }
            });

        } catch (err) {
            const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Unable to submit leave request. Please try again.';

            setErrorMessage(message);
            setToast({
                show: true,
                message,
                variant: 'danger'
            });
        }
    };

    const guidelines = [
        'Supported leave types: Sick Leave, Casual Leave, and Annual Leave.',
        'Start date and end date cannot be in the past.',
        'End date must be on or after the start date.',
        'Provide a clear reason up to 500 characters.',
        'Pending requests can be edited or cancelled from My Leaves.'
    ];

    return (
        <div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h2 className="fs-4 fw-bold text-dark mb-1">
                        Apply for Leave
                    </h2>
                    <p className="text-muted small mb-0">
                        Fill out the details below to submit a new leave request.
                    </p>
                </div>

                <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => navigate('/employee/leaves')}
                    className="fw-semibold"
                >
                    View My Leaves
                </Button>
            </div>

            <Row className="g-4">
                <Col xs={12} lg={8}>
                    <Card className="corporate-card">
                        <Card.Body className="p-4">
                            <LeaveForm
                                onSubmit={handleApplyLeave}
                                onCancel={() => navigate('/employee/leaves')}
                                submitLabel="Submit Leave Request"
                                submittingLabel="Submitting..."
                                cancelLabel="Back to My Leaves"
                                errorMessage={errorMessage}
                            />
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} lg={4}>
                    <Card className="corporate-card">
                        <Card.Body className="p-4">
                            <h6 className="fw-bold text-dark mb-3">
                                Application Guidelines
                            </h6>

                            <ul className="ps-3 mb-0 small text-secondary d-flex flex-column gap-2">
                                {guidelines.map((rule, index) => (
                                    <li key={index}>{rule}</li>
                                ))}
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Toast
                show={toast.show}
                message={toast.message}
                variant={toast.variant}
                onClose={() => setToast({ ...toast, show: false })}
            />

        </div>
    );
};

export default ApplyLeave;
