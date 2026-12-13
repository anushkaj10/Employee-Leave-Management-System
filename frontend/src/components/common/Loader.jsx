import { Spinner } from 'react-bootstrap';

// Reusable loading spinner for full-page or section loading states
const Loader = ({ text = 'Loading...', fullPage = false }) => {

    return (
        <div className={fullPage ? 'page-loader' : 'd-flex flex-column align-items-center justify-content-center py-5'}>
            <Spinner animation="border" variant="primary" role="status" />
            {text && (
                <p className="text-muted small mt-2 mb-0">{text}</p>
            )}
        </div>
    );
};

export default Loader;
