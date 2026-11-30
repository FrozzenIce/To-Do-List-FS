import { request } from './api';

export function register(userData) {
    return request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    });
}

export function login(credentials) {
    return request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    });
}

export function getCurrentUser() {
    return request('/auth/me');
}

export function updateProfile(profileData) {
    return request('/auth/me', {
        method: 'PUT',
        body: JSON.stringify(profileData),
    });
}

export function changePassword(passwordData) {
    return request('/auth/change-password', {
        method: 'PUT',
        body: JSON.stringify(passwordData),
    });
}

export function deleteAccount(password) {
    return request('/auth/me', {
        method: 'DELETE',
        body: JSON.stringify({ password }),
    });
}