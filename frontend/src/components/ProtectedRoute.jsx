import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // Wait until the initial authentication check finishes.
    if (loading) {
        return (
            <div className="auth-loading">
                <p>Checking authentication...</p>
            </div>
        );
    }

    // Redirect unauthenticated users to the login page.
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Render the matched child route.
    return <Outlet />;
}

export default ProtectedRoute;