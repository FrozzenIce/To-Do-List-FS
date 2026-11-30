import { useState } from 'react';
import { Link } from 'react-router-dom';

import { register } from './services/authService';
import './styles/Signup.css';

function Signup() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setSubmitting(true);

        try {
            await register({
                username: username.trim(),
                email: email.trim(),
                password,
            });

            setSuccess(true);
        } catch (err) {
            setError(
                err.message || 'Unable to create your account. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (success) {
        return (
            <main className="signup-page">
                <section className="signup-card">
                    <div className="signup-header">
                        <h1>Account created!</h1>
                        <p>Your account has been registered successfully.</p>
                    </div>

                    <Link className="signup-submit" to="/login">
                        Continue to Login
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="signup-page">
            <section className="signup-card">
                <div className="signup-header">
                    <h1>Create an account</h1>
                    <p>Sign up to start organizing your tasks.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="signup-field">
                        <label htmlFor="username">Username</label>

                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                            placeholder="Choose a username"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="email">Email</label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            placeholder="Create a password"
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="confirm-password">
                            Confirm Password
                        </label>

                        <input
                            id="confirm-password"
                            type="password"
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(event.target.value)
                            }
                            placeholder="Enter your password again"
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    {error && (
                        <p className="signup-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        className="signup-submit"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="signup-footer">
                    Already have an account?{' '}
                    <Link to="/login">Log in</Link>
                </p>
            </section>
        </main>
    );
}

export default Signup;