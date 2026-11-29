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