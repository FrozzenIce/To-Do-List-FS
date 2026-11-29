import {
    Navigate,
    Outlet,
    Route,
    Routes,
} from 'react-router-dom';

import Navbar from './Navbar.jsx';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function AppLayout() {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="app-content">
                <Outlet />
            </main>
        </div>
    );
}

function PlaceholderPage({ title, description }) {
    return (
        <div className="page-content">
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
    );
}

export default function App() {
    return (
        <Routes>
            {/* Public authentication pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected application pages */}
            <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                    <Route
                        path="/"
                        element={
                            <PlaceholderPage
                                title="Dashboard"
                                description="Welcome to your To Do List application."
                            />
                        }
                    />

                    <Route
                        path="/tasks"
                        element={
                            <PlaceholderPage
                                title="All Tasks"
                                description="Your tasks will appear here."
                            />
                        }
                    />

                    <Route
                        path="/account"
                        element={
                            <PlaceholderPage
                                title="Account Settings"
                                description="Manage your account details here."
                            />
                        }
                    />
                </Route>
            </Route>

            {/* Unknown routes */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
}