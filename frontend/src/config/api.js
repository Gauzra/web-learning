const API_BASE_URL = import.meta.env.DEV ? 'http://localhost:5000' : '';

export const apiUrl = (path = '') => {
    const normalizedPath = path.startsWith('/') ? path : '/' + path;
    return API_BASE_URL + normalizedPath;
};

export const apiBaseUrl = API_BASE_URL;
