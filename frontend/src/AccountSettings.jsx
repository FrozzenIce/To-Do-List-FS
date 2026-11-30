import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from './context/AuthContext';
import { useTheme } from './context/ThemeContext';

import {
    updateProfile,
    changePassword,
    deleteAccount,
} from './services/authService';

import './styles/AccountSettings.css';

const THEME_OPTIONS = [
    { value: 'system', label: 'System', description: 'Follow your device settings' },
    { value: 'light', label: 'Light', description: 'Always use light appearance' },
    { value: 'dark', label: 'Dark', description: 'Always use dark appearance' },
];

const PALETTE_OPTIONS = [
    { value: 'violet', label: 'Violet', color: '#8B7CFF' },
    { value: 'blue', label: 'Blue', color: '#3985E8' },
    { value: 'emerald', label: 'Emerald', color: '#159B70' },
    { value: 'rose', label: 'Rose', color: '#E05278' },
    { value: 'amber', label: 'Amber', color: '#C58A18' },
];

function AccountSettings() {
    const { user, refreshUser, logout } = useAuth();
    const { themeMode, resolvedTheme, setThemeMode, palette, setPalette } = useTheme();

    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        username: user?.username || '',
        email: user?.email || '',
    });

    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [dialog, setDialog] = useState(null);
    const [dialogStep, setDialogStep] = useState('password');
    const [currentPassword, setCurrentPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        setProfile({
            username: user?.username || '',
            email: user?.email || '',
        });
    }, [user]);

    function handleProfileChange(event) {
        const { name, value } = event.target;

        setProfile(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    function handlePasswordChange(event) {
        const { name, value } = event.target;

        setPasswords(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    function openDialog(type) {
        setDialog(type);
        setDialogStep('password');
        setCurrentPassword('');
        setError('');
        setSuccess('');
    }

    function closeDialog() {
        if (loading) return;

        setDialog(null);
        setDialogStep('password');
        setCurrentPassword('');
        setError('');
    }

    function handleProfileSubmit(event) {
        event.preventDefault();

        if (!profile.username.trim() || !profile.email.trim()) {
            setError('Username and email are required.');
            return;
        }

        if (
            profile.username.trim() === user?.username &&
            profile.email.trim() === user?.email
        ) {
            setError('No profile changes were made.');
            return;
        }

        openDialog('profile');
    }

    function handlePasswordVerification(event) {
        event.preventDefault();

        if (!currentPassword.trim()) {
            setError('Please enter your current password.');
            return;
        }

        setError('');
        setDialogStep('confirm');
    }

    async function confirmProfileUpdate() {
        setLoading(true);
        setError('');

        try {
            await updateProfile({
                username: profile.username.trim(),
                email: profile.email.trim(),
                password: currentPassword,
            });

            await refreshUser();

            // Close the dialog after a successful update.
            setDialog(null);
            setDialogStep('password');
            setCurrentPassword('');

            setSuccess('Your profile has been updated successfully.');
        } catch (err) {
            setDialogStep('password');
            setCurrentPassword('');
            setError(err.message || 'Unable to update your profile.');
        } finally {
            setLoading(false);
        }
    }

    async function handleChangePassword(event) {
        event.preventDefault();

        setError('');
        setSuccess('');

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError('New passwords do not match.');
            return;
        }

        if (passwords.newPassword.length < 8) {
            setError('Your new password must be at least 8 characters.');
            return;
        }

        setLoading(true);

        try {
            await changePassword({
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword,
            });

            setPasswords({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            });

            setSuccess('Your password has been changed successfully.');
        } catch (err) {
            setError(err.message || 'Unable to change your password.');
        } finally {
            setLoading(false);
        }
    }

    async function confirmAccountDeletion() {
        setLoading(true);
        setError('');

        try {
            await deleteAccount(currentPassword);

            logout();
            navigate('/signup', { replace: true });
        } catch (err) {
            setDialogStep('password');
            setCurrentPassword('');
            setError(err.message || 'Unable to delete your account.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="settings-page">
            <h1>Account Settings</h1>

            <p className="settings-description">
                Manage your account information and security.
            </p>

            {error && !dialog && (
                <p className="settings-message error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="settings-message success" role="status">
                    {success}
                </p>
            )}

            {/* Appearance Settings */}
            <section className="settings-card appearance-card">
                <h2>Appearance</h2>

                <p>
                    Customize how the application looks on your device.
                </p>

                <div
                    className="appearance-options"
                    role="group"
                    aria-label="Theme preference"
                >
                    {THEME_OPTIONS.map(option => (
                        <button
                            key={option.value}
                            type="button"
                            className={`appearance-option ${
                                themeMode === option.value ? 'selected' : ''
                            }`}
                            onClick={() => setThemeMode(option.value)}
                            aria-pressed={themeMode === option.value}
                        >
                            <span className="appearance-option-label">
                                {option.label}
                            </span>

                            <span className="appearance-option-description">
                                {option.description}
                            </span>
                        </button>
                    ))}
                </div>

                <p className="appearance-current">
                    Currently using: <strong>
                        {resolvedTheme === 'dark' ? 'Dark' : 'Light'}
                    </strong>
                    {themeMode === 'system' && ' (based on your device)'}
                </p>

                <div className="palette-section">
                    <h3>Accent Color</h3>

                    <p>
                        Choose the color used for buttons, highlights, and active elements.
                    </p>

                    <div
                        className="palette-options"
                        role="group"
                        aria-label="Accent color palette"
                    >
                        {PALETTE_OPTIONS.map(option => (
                            <button
                                key={option.value}
                                type="button"
                                className={`palette-option ${
                                    palette === option.value ? 'selected' : ''
                                }`}
                                onClick={() => setPalette(option.value)}
                                aria-label={`${option.label} accent color`}
                                aria-pressed={palette === option.value}
                                title={option.label}
                            >
                                <span
                                    className="palette-swatch"
                                    style={{ backgroundColor: option.color }}
                                />

                                <span className="palette-label">
                                    {option.label}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Profile Settings */}
            <section className="settings-card">
                <h2>Profile Information</h2>
                <p>Update your username and email address.</p>

                <form onSubmit={handleProfileSubmit}>
                    <label htmlFor="username">Username</label>

                    <input
                        id="username"
                        type="text"
                        name="username"
                        value={profile.username}
                        onChange={handleProfileChange}
                        required
                    />

                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleProfileChange}
                        required
                    />

                    <button type="submit" className="settings-button">
                        Save Changes
                    </button>
                </form>
            </section>

            {/* Password Settings */}
            <section className="settings-card">
                <h2>Change Password</h2>
                <p>Choose a strong password for your account.</p>

                <form onSubmit={handleChangePassword}>
                    <label htmlFor="currentPassword">Current Password</label>

                    <input
                        id="currentPassword"
                        type="password"
                        name="currentPassword"
                        value={passwords.currentPassword}
                        onChange={handlePasswordChange}
                        autoComplete="current-password"
                        required
                    />

                    <label htmlFor="newPassword">New Password</label>

                    <input
                        id="newPassword"
                        type="password"
                        name="newPassword"
                        value={passwords.newPassword}
                        onChange={handlePasswordChange}
                        autoComplete="new-password"
                        required
                    />

                    <label htmlFor="confirmPassword">Confirm New Password</label>

                    <input
                        id="confirmPassword"
                        type="password"
                        name="confirmPassword"
                        value={passwords.confirmPassword}
                        onChange={handlePasswordChange}
                        autoComplete="new-password"
                        required
                    />

                    <button
                        type="submit"
                        className="settings-button"
                        disabled={loading}
                    >
                        Change Password
                    </button>
                </form>
            </section>

            {/* Danger Zone */}
            <section className="settings-card danger-zone">
                <h2>Danger Zone</h2>

                <p>
                    Deleting your account is permanent and cannot be undone.
                </p>

                <button
                    type="button"
                    className="delete-button"
                    onClick={() => openDialog('delete')}
                >
                    Delete Account
                </button>
            </section>

            {/* Password and Confirmation Dialog */}
            {dialog && (
                <div className="settings-dialog-overlay" role="presentation">
                    <section
                        className="settings-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="dialog-title"
                    >
                        {dialogStep === 'password' ? (
                            <>
                                <h2 id="dialog-title">Confirm Your Identity</h2>

                                <p>
                                    {dialog === 'profile'
                                        ? 'Enter your current password before updating your profile.'
                                        : 'Enter your current password before proceeding with account deletion.'}
                                </p>

                                {error && (
                                    <p className="settings-message error" role="alert">
                                        {error}
                                    </p>
                                )}

                                <form onSubmit={handlePasswordVerification}>
                                    <label htmlFor="dialogPassword">
                                        Current Password
                                    </label>

                                    <input
                                        id="dialogPassword"
                                        type="password"
                                        value={currentPassword}
                                        onChange={event => {
                                            setCurrentPassword(event.target.value);
                                            setError('');
                                        }}
                                        autoComplete="current-password"
                                        autoFocus
                                        required
                                    />

                                    <div className="dialog-actions">
                                        <button
                                            type="button"
                                            className="dialog-cancel"
                                            onClick={closeDialog}
                                        >
                                            Cancel
                                        </button>

                                        <button type="submit" className="settings-button">
                                            Continue
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            <>
                                <h2 id="dialog-title">
                                    {dialog === 'profile'
                                        ? 'Confirm Profile Changes'
                                        : 'Confirm Account Deletion'}
                                </h2>

                                {dialog === 'profile' ? (
                                    <>
                                        <p>
                                            Are you sure you want to save these changes?
                                        </p>

                                        <div className="profile-change-preview">
                                            <p>
                                                <strong>Username:</strong>
                                                {' '}{user?.username} → {profile.username.trim()}
                                            </p>

                                            <p>
                                                <strong>Email:</strong>
                                                {' '}{user?.email} → {profile.email.trim()}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <p className="delete-warning">
                                        This action will permanently delete your account.
                                        Your account data may not be recoverable.
                                        Are you absolutely sure?
                                    </p>
                                )}

                                {error && (
                                    <p className="settings-message error" role="alert">
                                        {error}
                                    </p>
                                )}

                                <div className="dialog-actions">
                                    <button
                                        type="button"
                                        className="dialog-cancel"
                                        onClick={closeDialog}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="button"
                                        className={
                                            dialog === 'delete'
                                                ? 'delete-button'
                                                : 'settings-button'
                                        }
                                        onClick={
                                            dialog === 'profile'
                                                ? confirmProfileUpdate
                                                : confirmAccountDeletion
                                        }
                                        disabled={loading}
                                    >
                                        {loading
                                            ? 'Processing...'
                                            : dialog === 'profile'
                                                ? 'Confirm Changes'
                                                : 'Permanently Delete'}
                                    </button>
                                </div>
                            </>
                        )}
                    </section>
                </div>
            )}
        </div>
    );
}

export default AccountSettings;