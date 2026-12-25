import { Navigate, Outlet } from 'react-router-dom';
import FullScreenLoader from '../../../components/ui/FullScreenLoader.jsx';
import { EAuthStatus, useAuthStore } from '../../../store/auth.store.js';

export default function RequireGuest() {
  const status = useAuthStore((state) => state.status);
  if (status === EAuthStatus.LOADING) {
    return <FullScreenLoader />;
  }
  return status === EAuthStatus.SIGNED_IN ? <Navigate to="/" replace /> : <Outlet />;
}
