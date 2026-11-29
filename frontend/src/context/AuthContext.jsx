import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import {
    login as loginUser,
    getCurrentUser,
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        () => localStorage.getItem('token')
    );

    const [loading, setLoading] = useState(true);

    // Restore the user's session when the application starts.
    useEffect(() => {
        async function restoreSession() {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await getCurrentUser();

                setUser(response.user);
            } catch (error) {
                // Only remove the token if authentication failed.
                if (error.status === 401 || error.status === 403) {
                    localStorage.removeItem('token');
                    setToken(null);
                    setUser(null);
                }
            } finally {
                setLoading(false);
            }
        }

        restoreSession();
    }, []);

    // Authenticate the user and retrieve their profile.
    async function login(credentials) {
        const response = await loginUser(credentials);

        const authToken = response.token;

        if (!authToken) {
            throw new Error('Login response did not contain a token');
        }

        localStorage.setItem('token', authToken);
        setToken(authToken);

        try {
            const userResponse = await getCurrentUser();

            setUser(userResponse.user);

            return userResponse;
        } catch (error) {
            // Roll back authentication if retrieving the profile fails.
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);

            throw error;
        }
    }

    // Log out the current user.
    function logout() {
        localStorage.removeItem('token');

        setToken(null);
        setUser(null);
    }

    const value = {
        user,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook for accessing authentication state.
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used within an AuthProvider'
        );
    }

    return context;
}