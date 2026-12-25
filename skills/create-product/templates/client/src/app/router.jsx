import { createBrowserRouter } from 'react-router-dom';
import AppShell from '../components/layout/AppShell.jsx';
import FullScreenLoader from '../components/ui/FullScreenLoader.jsx';
import RequireGuest from '../features/auth/components/RequireGuest.jsx';
import RequireSession from '../features/auth/components/RequireSession.jsx';

const lazyRoute = (importRoute) => async () => {
  const module = await importRoute();
  return { Component: module.default };
};

export const router = createBrowserRouter([
  {
    hydrateFallbackElement: <FullScreenLoader />,
    children: [
      {
        element: <RequireSession />,
        children: [
          {
            element: <AppShell />,
            children: [
              { path: '/', lazy: lazyRoute(() => import('../routes/HomeRoute.jsx')) },
              { path: '/account', lazy: lazyRoute(() => import('../routes/AccountRoute.jsx')) },
            ],
          },
        ],
      },
      {
        element: <RequireGuest />,
        children: [
          { path: '/sign-in', lazy: lazyRoute(() => import('../routes/SignInRoute.jsx')) },
          { path: '/sign-up', lazy: lazyRoute(() => import('../routes/SignUpRoute.jsx')) },
        ],
      },
      { path: '*', lazy: lazyRoute(() => import('../routes/NotFoundRoute.jsx')) },
    ],
  },
]);
