import { Toast as BsToast, ToastContainer } from 'react-bootstrap';

// Reusable toast notification anchored at top-right
const Toast = ({
    show,
    message,
    variant = 'success',
    title,
    delay = 3500,
    onClose
}) => {

    const defaultTitles = {
        success: 'Success',
        danger: 'Error',
        warning: 'Warning',
        info: 'Info'
    };

    const heading = title || defaultTitles[variant] || 'Notification';

    return (
        <ToastContainer position="top-end" className="p-3 app-toast-container">
            <BsToast
                show={show}
                onClose={onClose}
                delay={delay}
                autohide
                bg={variant}
                className="app-toast text-white"
            >
                <BsToast.Header closeButton className="fw-semibold">
                    <strong className="me-auto">{heading}</strong>
                </BsToast.Header>

                <BsToast.Body>{message}</BsToast.Body>
            </BsToast>
        </ToastContainer>
    );
};

export default Toast;
