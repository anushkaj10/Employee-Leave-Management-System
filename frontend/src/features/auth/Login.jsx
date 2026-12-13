import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';

import AuthLayout from './AuthLayout';
import PasswordInput from './PasswordInput';
import useAuth from '../../hooks/useAuth';
import { loginSchema } from '../../utils/validators';
import { getDashboardPath } from '../../utils/roleUtils';

const Login = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const {
        login,
        loading,
        error,
        clearAuthError
    } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(loginSchema)
    });

    // Handle login form submission
    const onSubmit = async (data) => {

        try {
            const user = await login(data);

            navigate(getDashboardPath(user), {
                replace: true
            });

        } catch {
            // Error state is handled by Redux
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to access your leave management workspace."
        >

            {location.state?.message && (
                <Alert variant="success" className="py-2 small">
                    {location.state.message}
                </Alert>
            )}

            {error && (
                <Alert variant="danger" className="py-2 small">
                    {error}
                </Alert>
            )}

            <Form onSubmit={handleSubmit(onSubmit)} noValidate>

                <Form.Group className="mb-3 auth-input-group" controlId="loginEmail">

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

                <div className="mb-4">
                    <PasswordInput
                        id="loginPassword"
                        label="Password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        registerProps={register('password')}
                        error={errors.password?.message}
                    />
                </div>

                <Button
                    type="submit"
                    className="w-100 auth-button"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Spinner size="sm" className="me-2" />
                            Signing in...
                        </>
                    ) : (
                        'Sign In'
                    )}
                </Button>

            </Form>

            <div className="text-center mt-4 small">
                <span className="text-muted">
                    Don&apos;t have an employee account?{' '}
                </span>

                <Link
                    to="/signup"
                    className="auth-link"
                    onClick={clearAuthError}
                >
                    Create Account
                </Link>
            </div>

        </AuthLayout>
    );
};

export default Login;
