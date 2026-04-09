import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',        // ← CHANGED: Use proxy instead of direct localhost
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Skip token for public auth routes
    if (config.url?.includes('/auth/')) {
      return config;
    }

    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      try {
        const { state } = JSON.parse(authStorage);
        if (state?.accessToken) {
          config.headers.Authorization = `Bearer ${state.accessToken}`;
        }
      } catch (e) {
        console.error("Auth parsing error", e);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for refresh token logic (unchanged)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const authStorage = localStorage.getItem('auth-storage');
        if (authStorage) {
          const { state } = JSON.parse(authStorage);
          if (state.refreshToken) {
            const response = await axios.post('/api/v1/auth/refresh', {   // ← CHANGED here too
              refreshToken: state.refreshToken
            });

            const { accessToken, refreshToken } = response.data;
            
            localStorage.setItem('auth-storage', JSON.stringify({
              state: { ...state, accessToken, refreshToken },
              version: 0
            }));

            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return api(originalRequest);
          }
        }
      } catch (refreshError) {
        localStorage.removeItem('auth-storage');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;