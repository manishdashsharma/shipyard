import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, unwrap } from '../../../config/api.config.js';
import { useAuthStore } from '../../../store/auth.store.js';

const useStartSession = (path) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials) => unwrap(await api.post(path, credentials)),
    onSuccess: ({ accessToken, user }) => {
      queryClient.setQueryData(['me'], user);
      useAuthStore.getState().setAccessToken(accessToken);
    },
  });
};

export const useSignIn = () => useStartSession('/auth/sign-in');

export const useSignUp = () => useStartSession('/auth/sign-up');

const useEndSession = (path) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.post(path),
    onSuccess: () => {
      useAuthStore.getState().clearSession();
      queryClient.clear();
    },
  });
};

export const useSignOut = () => useEndSession('/auth/logout');

export const useSignOutEverywhere = () => useEndSession('/auth/logout-all');
