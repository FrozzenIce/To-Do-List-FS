import {
    Navigate,
    Outlet,
    Route,
    Routes,
} from 'react-router-dom';

import Navbar from './Navbar.jsx';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import Dashboard from './Dashboard.jsx';
import AllTasks from './AllTasks.jsx';
import Categories from './Categories.jsx';
import AccountSettings from './AccountSettings.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';
import { TaskProvider } from './context/TaskContext.jsx';

import './styles/App.css';

function AppLayout() {
    return (
        <TaskProvider>
            <div className="app-layout">
                <Navbar />

                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </TaskProvider>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Dashboard />} />

                    <Route path="/tasks" element={<AllTasks />} />

                    <Route
                        path="/categories"
                        element={<Categories />}
                    />

                    <Route
                        path="/account"
                        element={<AccountSettings />}
                    />
                </Route>
            </Route>

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
}

export default App;