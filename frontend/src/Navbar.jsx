import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faBars,
    faSignOut,
    faTasks,
    faHome,
    faFolder,
    faGear,
} from '@fortawesome/free-solid-svg-icons';

import { useAuth } from './context/AuthContext';

import './styles/Navbar.css';

const NAV_ITEMS = [
    {
        label: 'Home',
        path: '/',
        icon: faHome,
    },
    {
        label: 'All Tasks',
        path: '/tasks',
        icon: faTasks,
    },
    {
        label: 'Categories',
        path: '/categories',
        icon: faFolder,
    },
    {
        label: 'Account Settings',
        path: '/account',
        icon: faGear,
    },
];

function Navbar() {
    const [expanded, setExpanded] = useState(false);

    const { logout } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    // Collapse the sidebar whenever the user changes pages.
    useEffect(() => {
        setExpanded(false);
    }, [location.pathname]);

    function handleLogout() {
        logout();
        navigate('/login', { replace: true });
    }

    return (
        <nav
            className={`sidebar ${expanded ? 'expanded' : ''}`}
            aria-label="Main navigation"
        >
            <button
                type="button"
                className="navbar-button"
                onClick={() => setExpanded(prev => !prev)}
                aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
                aria-expanded={expanded}
                data-tooltip="Menu"
            >
                <FontAwesomeIcon
                    icon={faBars}
                    className="navbar-icon"
                />

                <span className={`navbar-text ${expanded ? 'show' : ''}`}>
                    Menu
                </span>
            </button>

            {NAV_ITEMS.map(item => (
                <button
                    key={item.label}
                    type="button"
                    className={`navbar-button ${
                        location.pathname === item.path ? 'active' : ''
                    }`}
                    onClick={() => navigate(item.path)}
                    data-tooltip={item.label}
                    aria-label={item.label}
                >
                    <FontAwesomeIcon
                        icon={item.icon}
                        className="navbar-icon"
                    />

                    <span className={`navbar-text ${expanded ? 'show' : ''}`}>
                        {item.label}
                    </span>
                </button>
            ))}

            <button
                type="button"
                className="navbar-button logout-button"
                onClick={handleLogout}
                data-tooltip="Sign Out"
                aria-label="Sign Out"
            >
                <FontAwesomeIcon
                    icon={faSignOut}
                    className="navbar-icon"
                />

                <span className={`navbar-text ${expanded ? 'show' : ''}`}>
                    Sign Out
                </span>
            </button>
        </nav>
    );
}

export default Navbar;