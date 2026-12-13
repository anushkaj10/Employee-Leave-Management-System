import { useState } from 'react';
import { Form } from 'react-bootstrap';

// Reusable password input with show/hide visibility toggle
const PasswordInput = ({
    id,
    label,
    placeholder,
    autoComplete,
    error,
    registerProps
}) => {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <Form.Group className="auth-input-group" controlId={id}>

            <Form.Label>{label}</Form.Label>

            <div className="auth-password-wrapper">
                <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    {...registerProps}
                    isInvalid={!!error}
                />

                <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? `Hide ${label}` : `Show ${label}`}
                >
                    {showPassword ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    )}
                </button>
            </div>

            {error && (
                <div className="invalid-feedback d-block">
                    {error}
                </div>
            )}

        </Form.Group>
    );
};

export default PasswordInput;
