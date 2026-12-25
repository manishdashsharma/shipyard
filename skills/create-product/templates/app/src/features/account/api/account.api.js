import { useQuery } from '@tanstack/react-query';
import { api, unwrap } from '../../../config/api.config.js';

export const useMe = () =>
  useQuery({
    queryKey: ['me'],
    queryFn: async () => unwrap(await api.get('/auth/me')).user,
  });

export const useSessions = () =>
  useQuery({
    queryKey: ['sessions'],
    queryFn: async () => unwrap(await api.get('/auth/sessions')).sessions,
  });
