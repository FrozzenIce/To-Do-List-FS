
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

    // Authenticate the user.
    async function login(credentials) {
        const response = await loginUser(credentials);

        const authToken = response.token;

        if (!authToken) {
            throw new Error(
                'Login response did not contain a token'
            );
        }

        localStorage.setItem('token', authToken);
        setToken(authToken);

        try {
            const userResponse = await getCurrentUser();

            setUser(userResponse.user);

            return userResponse;
        } catch (error) {
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);

            throw error;
        }
    }

    // Retrieve the latest user profile.
    async function refreshUser() {
        const response = await getCurrentUser();

        setUser(response.user);

        return response.user;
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
        refreshUser,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used within an AuthProvider'
        );
    }

    return context;
}
