import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Attach Token
api.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 & Refresh Token
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Prevent infinite loops
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Build refresh token request (Assuming endpoint /auth/refresh)
                // Adjust endpoint based on actual API documentation
                const refreshToken = useAuthStore.getState().user?.refreshToken; // Assuming user object has refreshToken, or store it separately

                if (!refreshToken) {
                    throw new Error("No refresh token available");
                }

                const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/refresh`, {
                    refreshToken: refreshToken,
                });

                const { accessToken } = response.data;

                // Update store with new token (We might need a setToken action or use login again)
                // For now, let's assume we just update the token in the store state directly or via a specific action if we add one.
                // Ideally, useAuthStore.getState().setToken(accessToken)

                // Since we don't have a standalone setToken, we might need to partially update.
                // Let's rely on the user re-login flow if refresh fails for this MVP, 
                // OR we can add a setToken method to the store. 
                // For this specific iteration, I'll allow it to fail to logout if refresh logic isn't fully defined by backend spec.

                // But to be helpful:
                useAuthStore.setState({ token: accessToken });

                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                // Logout if refresh fails
                useAuthStore.getState().logout();
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
