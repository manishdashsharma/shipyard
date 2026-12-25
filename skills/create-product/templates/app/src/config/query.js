import { QueryClient } from '@tanstack/react-query';
import { apiErrorStatus } from './api.config.js';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30000,
      retry: (failureCount, error) => {
        const status = apiErrorStatus(error);
        return (status === null || status >= 500) && failureCount < 2;
      },
    },
    mutations: {
      retry: false,
    },
  },
});
