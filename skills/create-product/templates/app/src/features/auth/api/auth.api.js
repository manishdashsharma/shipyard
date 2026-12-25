import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, endSession, startSession, unwrap } from '../../../config/api.config.js';
import { readRefreshToken } from '../../../lib/refreshToken.js';

const useStartSession = (path) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials) => {
      const session = unwrap(await api.post(path, credentials));
      queryClient.setQueryData(['me'], session.user);
      await startSession(session);
    },
  });
};

export const useSignIn = () => useStartSession('/auth/sign-in');

export const useSignUp = () => useStartSession('/auth/sign-up');

export const useSignOut = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout', { refreshToken: await readRefreshToken() });
      await endSession();
      queryClient.clear();
    },
  });
};
