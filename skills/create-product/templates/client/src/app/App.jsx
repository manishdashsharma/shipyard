import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { queryClient } from '../config/query.js';
import useBootstrapAuth from '../hooks/useBootstrapAuth.js';
import { router } from './router.jsx';

export default function App() {
  useBootstrapAuth();
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
