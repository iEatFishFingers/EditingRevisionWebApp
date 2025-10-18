/**
 * API Utility Functions
 * Centralized API communication
 */

const API_BASE_URL = '/api'; // Update with your actual API URL

/**
 * HTTP request wrapper
 */
async function request(endpoint, options = {}) {
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const config = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers,
        },
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return { success: true, data };
    } catch (error) {
        console.error('API request failed:', error);
        return { success: false, error: error.message };
    }
}

/**
 * GET request
 */
export async function get(endpoint) {
    return request(endpoint, {
        method: 'GET',
    });
}

/**
 * POST request
 */
export async function post(endpoint, data) {
    return request(endpoint, {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

/**
 * PUT request
 */
export async function put(endpoint, data) {
    return request(endpoint, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

/**
 * DELETE request
 */
export async function del(endpoint) {
    return request(endpoint, {
        method: 'DELETE',
    });
}

/**
 * Upload file
 */
export async function uploadFile(endpoint, file, onProgress = null) {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const xhr = new XMLHttpRequest();

        return new Promise((resolve, reject) => {
            xhr.upload.addEventListener('progress', (e) => {
                if (e.lengthComputable && onProgress) {
                    const percentComplete = (e.loaded / e.total) * 100;
                    onProgress(percentComplete);
                }
            });

            xhr.addEventListener('load', () => {
                if (xhr.status >= 200 && xhr.status < 300) {
                    const data = JSON.parse(xhr.responseText);
                    resolve({ success: true, data });
                } else {
                    reject(new Error(`Upload failed: ${xhr.statusText}`));
                }
            });

            xhr.addEventListener('error', () => {
                reject(new Error('Upload failed'));
            });

            xhr.open('POST', `${API_BASE_URL}${endpoint}`);
            xhr.send(formData);
        });
    } catch (error) {
        console.error('File upload failed:', error);
        return { success: false, error: error.message };
    }
}
