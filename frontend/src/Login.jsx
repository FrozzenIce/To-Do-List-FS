import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from './context/AuthContext';
import './styles/Login.css';

function Login() {
    const { login, isAuthenticated, loading } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const redirectTo = location.state?.from?.pathname || '/';

    if (loading) {
        return (
            <div className="login-page">
                <p>Checking authentication...</p>
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setSubmitting(true);

        try {
            await login({
                identifier: identifier.trim(),
                password,
            });

            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(err.message || 'Unable to log in. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="login-header">
                    <h1>Welcome back</h1>
                    <p>Log in to manage your tasks.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="login-field">
                        <label htmlFor="identifier">
                            Email or Username
                        </label>

                        <input
                            id="identifier"
                            type="text"
                            value={identifier}
                            onChange={(event) =>
                                setIdentifier(event.target.value)
                            }
                            placeholder="Enter your email or username"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    {error && (
                        <p className="login-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        className="login-submit"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting ? 'Logging in...' : 'Log In'}
                    </button>
                </form>

                <p className="login-footer">
                    Don't have an account?{' '}
                    <Link to="/signup">Sign up</Link>
                </p>
            </section>
        </main>
    );
}

export default Login;