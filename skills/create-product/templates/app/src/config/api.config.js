import axios, { create } from 'axios';
import { env } from './env.js';
import { clearRefreshToken, readRefreshToken, saveRefreshToken } from '../lib/refreshToken.js';
import { readAccessToken, useAuthStore } from '../store/auth.store.js';

const baseURL = `${env.apiUrl}/v1`;
const headers = { 'X-Client': 'mobile' };
const REQUEST_TIMEOUT_MS = 10000;
const NO_REFRESH_PATHS = ['/auth/refresh', '/auth/sign-in', '/auth/sign-up'];

export const api = create({ baseURL, headers, timeout: REQUEST_TIMEOUT_MS });

export const unwrap = (response) => response.data.data;

export const apiErrorStatus = (error) => error?.response?.status ?? null;

export const apiErrorMessage = (error) =>
  error?.response?.data?.message || 'Something went wrong. Please try again.';

export const startSession = async ({ accessToken, refreshToken }) => {
  if (refreshToken) {
    await saveRefreshToken(refreshToken);
  }
  useAuthStore.getState().setAccessToken(accessToken);
};

export const endSession = async () => {
  await clearRefreshToken();
  useAuthStore.getState().clearSession();
};

api.interceptors.request.use((config) => {
  const token = readAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshing = null;

const requestRefresh = async () => {
  const refreshToken = await readRefreshToken();
  if (!refreshToken) {
    await endSession();
    throw new Error('No saved session');
  }
  try {
    const response = await axios.post(
      `${baseURL}/auth/refresh`,
      { refreshToken },
      { headers, timeout: REQUEST_TIMEOUT_MS },
    );
    await startSession(unwrap(response));
  } catch (error) {
    if (apiErrorStatus(error) === 401) {
      await endSession();
    }
    throw error;
  }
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
    const { config } = error;
    const shouldRefresh =
      apiErrorStatus(error) === 401 &&
      config &&
      !config.retried &&
      !NO_REFRESH_PATHS.includes(config.url);
    if (!shouldRefresh) {
      throw error;
    }
    await refreshAccessToken();
    return api({ ...config, retried: true });
  },
);
