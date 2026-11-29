const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

export async function request(endpoint, options = {}) {
    if (!API_URL) {
        throw new Error('VITE_API_URL is not configured');
    }

    // Prepare request headers
    const headers = new Headers(options.headers);

    headers.set('Accept', 'application/json');

    if (options.body != null && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    // Attach JWT if available
    const token = localStorage.getItem('token');

    if (token && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    // Send request
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    // Parse response
    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = responseText;
        }
    }

    // Handle HTTP errors
    if (!response.ok) {
        const message =
            typeof data === 'object' && data !== null
                ? data.message || data.error
                : null;

        const error = new Error(
            message || `Request failed with status ${response.status}`
        );

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
}