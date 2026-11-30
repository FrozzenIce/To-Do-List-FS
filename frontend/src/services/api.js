const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

function getFriendlyErrorMessage(status) {
    switch (status) {
        case 400:
            return 'Please check the information you entered and try again.';

        case 401:
            return 'We could not authenticate your request. Please sign in and try again.';

        case 403:
            return 'You do not have permission to perform this action.';

        case 404:
            return 'The requested resource could not be found.';

        case 409:
            return 'This action conflicts with existing information.';

        case 429:
            return 'Too many requests. Please wait a moment and try again.';

        default:
            if (status >= 500) {
                return 'Something went wrong on our end. Please try again later.';
            }

            return 'Something went wrong. Please try again.';
    }
}

export async function request(endpoint, options = {}) {
    if (!API_URL) {
        throw new Error(
            'The application is not configured correctly. Please contact support.'
        );
    }

    // Prepare request headers.
    const headers = new Headers(options.headers);

    headers.set('Accept', 'application/json');

    if (options.body != null && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    // Attach JWT if available.
    const token = localStorage.getItem('token');

    if (token && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    // Send request.
    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });
    } catch (cause) {
        if (cause.name === 'AbortError') {
            throw cause;
        }

        const error = new Error(
            'Unable to connect to the server. Please check your connection and try again.'
        );

        error.cause = cause;

        throw error;
    }

    // Parse response.
    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = responseText;
        }
    }

    // Handle HTTP errors.
    if (!response.ok) {
        const backendMessage =
            typeof data === 'object' && data !== null
                ? data.message || data.error
                : null;

        const message =
            typeof backendMessage === 'string' && backendMessage.trim()
                ? backendMessage
                : getFriendlyErrorMessage(response.status);

        const error = new Error(message);

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
}