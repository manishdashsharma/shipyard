import axios from 'axios';
import { env } from './env.js';
import { readAccessToken, useAuthStore } from '../store/auth.store.js';

const baseURL = `${env.apiUrl}/v1`;
const NO_REFRESH_PATHS = ['/auth/refresh', '/auth/sign-in', '/auth/sign-up'];

export const api = axios.create({ baseURL, withCredentials: true });

export const unwrap = (response) => response.data.data;

api.interceptors.request.use((config) => {
  const token = readAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshing = null;

const requestRefresh = async () => {
  const { accessToken } = unwrap(
    await axios.post(`${baseURL}/auth/refresh`, null, { withCredentials: true }),
  );
  useAuthStore.getState().setAccessToken(accessToken);
  return accessToken;
};

export const refreshAccessToken = () => {
  if (!refreshing) {
    refreshing = requestRefresh().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const shouldRefresh =
      response?.status === 401 &&
      config &&
      !config.retried &&
      !NO_REFRESH_PATHS.includes(config.url);
    if (!shouldRefresh) {
      throw error;
    }
    try {
      await refreshAccessToken();
    } catch {
      useAuthStore.getState().clearSession();
      throw error;
    }
    return api({ ...config, retried: true });
  },
);

export const apiErrorMessage = (error) =>
  error?.response?.data?.message || 'Something went wrong. Please try again.';

export const apiErrorStatus = (error) => error?.response?.status ?? null;
