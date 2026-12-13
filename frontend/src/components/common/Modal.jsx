import { Modal as BsModal, Button, Spinner } from 'react-bootstrap';

// Reusable confirmation dialog for destructive or approval actions
const Modal = ({
    show,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    confirmVariant = 'primary',
    loading = false,
    onConfirm,
    onCancel
}) => {

    return (
        <BsModal show={show} onHide={loading ? undefined : onCancel} centered>

            <BsModal.Header closeButton={!loading}>
                <BsModal.Title className="fs-5 fw-bold text-dark">
                    {title}
                </BsModal.Title>
            </BsModal.Header>

            <BsModal.Body className="text-secondary">
                {message}
            </BsModal.Body>

            <BsModal.Footer className="border-top-0 pt-0">
                <Button
                    variant="light"
                    onClick={onCancel}
                    disabled={loading}
                >
                    {cancelText}
                </Button>

                <Button
                    variant={confirmVariant}
                    onClick={onConfirm}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Spinner size="sm" className="me-2" />
                            Processing...
                        </>
                    ) : (
                        confirmText
                    )}
                </Button>
            </BsModal.Footer>

        </BsModal>
    );
};

export default Modal;
