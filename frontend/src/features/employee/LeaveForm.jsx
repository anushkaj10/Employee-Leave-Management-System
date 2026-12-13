import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Form, Row, Col, Button, Alert, Spinner } from 'react-bootstrap';

import { leaveSchema, getTodayDateString } from '../../utils/validators';
import { LEAVE_TYPES, formatLeaveType, getLeaveDays } from '../../utils/leaveUtils';

const EMPTY_VALUES = {
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: ''
};

// Reusable leave form shared between Apply Leave and Edit Leave modal
const LeaveForm = ({
    initialValues = EMPTY_VALUES,
    onSubmit,
    onCancel,
    submitLabel = 'Submit Leave Request',
    submittingLabel = 'Submitting...',
    cancelLabel = 'Cancel',
    errorMessage = ''
}) => {

    const today = getTodayDateString();

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: yupResolver(leaveSchema),
        defaultValues: initialValues
    });

    const startDateValue = useWatch({ control, name: 'startDate' });
    const endDateValue = useWatch({ control, name: 'endDate' });
    const reasonValue = useWatch({ control, name: 'reason' }) || '';

    const hasValidRange =
        startDateValue &&
        endDateValue &&
        endDateValue >= startDateValue;

    const calculatedDays = hasValidRange
        ? getLeaveDays(startDateValue, endDateValue)
        : null;

    return (
        <Form onSubmit={handleSubmit(onSubmit)} noValidate>

            {errorMessage && (
                <Alert variant="danger" className="py-2 small">
                    {errorMessage}
                </Alert>
            )}

            <Form.Group className="mb-3" controlId="leaveType">
                <Form.Label className="fw-semibold small text-dark">
                    Leave Type
                </Form.Label>

                <Form.Select
                    {...register('leaveType')}
                    isInvalid={!!errors.leaveType}
                    disabled={isSubmitting}
                >
                    <option value="">Select leave type</option>
                    {LEAVE_TYPES.map((type) => (
                        <option key={type} value={type}>
                            {formatLeaveType(type)}
                        </option>
                    ))}
                </Form.Select>

                <Form.Control.Feedback type="invalid">
                    {errors.leaveType?.message}
                </Form.Control.Feedback>
            </Form.Group>

            <Row className="g-3 mb-3">
                <Col xs={12} sm={6}>
                    <Form.Group controlId="startDate">
                        <Form.Label className="fw-semibold small text-dark">
                            Start Date
                        </Form.Label>

                        <Form.Control
                            type="date"
                            min={today}
                            {...register('startDate')}
                            isInvalid={!!errors.startDate}
                            disabled={isSubmitting}
                        />

                        <Form.Control.Feedback type="invalid">
                            {errors.startDate?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col xs={12} sm={6}>
                    <Form.Group controlId="endDate">
                        <Form.Label className="fw-semibold small text-dark">
                            End Date
                        </Form.Label>

                        <Form.Control
                            type="date"
                            min={startDateValue || today}
                            {...register('endDate')}
                            isInvalid={!!errors.endDate}
                            disabled={isSubmitting}
                        />

                        <Form.Control.Feedback type="invalid">
                            {errors.endDate?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>
            </Row>

            {calculatedDays && (
                <div className="mb-3 px-3 py-2 rounded bg-light border small text-secondary">
                    Requested duration:{' '}
                    <strong className="text-dark">
                        {calculatedDays} {calculatedDays === 1 ? 'day' : 'days'}
                    </strong>
                </div>
            )}

            <Form.Group className="mb-4" controlId="leaveReason">
                <div className="d-flex justify-content-between align-items-center mb-1">
                    <Form.Label className="fw-semibold small text-dark mb-0">
                        Reason
                    </Form.Label>
                    <span className="small text-muted">
                        {reasonValue.length}/500
                    </span>
                </div>

                <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Briefly describe the reason for your leave..."
                    {...register('reason')}
                    isInvalid={!!errors.reason}
                    disabled={isSubmitting}
                />

                <Form.Control.Feedback type="invalid">
                    {errors.reason?.message}
                </Form.Control.Feedback>
            </Form.Group>

            <div className="d-flex flex-wrap justify-content-end gap-2">
                {onCancel && (
                    <Button
                        type="button"
                        variant="light"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        {cancelLabel}
                    </Button>
                )}

                <Button
                    type="submit"
                    className="auth-button px-4"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Spinner size="sm" className="me-2" />
                            {submittingLabel}
                        </>
                    ) : (
                        submitLabel
                    )}
                </Button>
            </div>

        </Form>
    );
};

export default LeaveForm;
