import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';

import AuthLayout from './AuthLayout';
import PasswordInput from './PasswordInput';
import { register as registerEmployee } from '../../api/authApi';
import { signupSchema } from '../../utils/validators';

const Signup = () => {

    const navigate = useNavigate();

    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: yupResolver(signupSchema)
    });

    // Handle employee registration
    const onSubmit = async (data) => {

        try {
            setError('');

            const userData = {
                name: data.name,
                email: data.email,
                password: data.password
            };

            await registerEmployee(userData);

            navigate('/login', {
                replace: true,
                state: {
                    message: 'Registration successful. Please sign in.'
                }
            });

        } catch (err) {

            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        }
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Register as an employee to apply and track leaves."
        >

            {error && (
                <Alert variant="danger" className="py-2 small">
                    {error}
                </Alert>
            )}

            <Form onSubmit={handleSubmit(onSubmit)} noValidate>

                <Form.Group className="mb-3 auth-input-group" controlId="signupName">

                    <Form.Label>Full Name</Form.Label>

                    <Form.Control
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        {...register('name')}
                        isInvalid={!!errors.name}
                    />

                    <Form.Control.Feedback type="invalid">
                        {errors.name?.message}
                    </Form.Control.Feedback>

                </Form.Group>

                <Form.Group className="mb-3 auth-input-group" controlId="signupEmail">

                    <Form.Label>Email Address</Form.Label>

                    <Form.Control
                        type="email"
                        placeholder="name@company.com"
                        autoComplete="email"
                        {...register('email')}
                        isInvalid={!!errors.email}
                    />

                    <Form.Control.Feedback type="invalid">
                        {errors.email?.message}
                    </Form.Control.Feedback>

                </Form.Group>

                <div className="mb-3">
                    <PasswordInput
                        id="signupPassword"
                        label="Password"
                        placeholder="Minimum 8 characters"
                        autoComplete="new-password"
                        registerProps={register('password')}
                        error={errors.password?.message}
                    />
                </div>

                <div className="mb-4">
                    <PasswordInput
                        id="confirmPassword"
                        label="Confirm Password"
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        registerProps={register('confirmPassword')}
                        error={errors.confirmPassword?.message}
                    />
                </div>

                <Button
                    type="submit"
                    className="w-100 auth-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Spinner size="sm" className="me-2" />
                            Creating Account...
                        </>
                    ) : (
                        'Create Account'
                    )}
                </Button>

            </Form>

            <div className="text-center mt-4 small">
                <span className="text-muted">
                    Already have an account?{' '}
                </span>

                <Link to="/login" className="auth-link">
                    Sign In
                </Link>
            </div>

        </AuthLayout>
    );
};

export default Signup;
