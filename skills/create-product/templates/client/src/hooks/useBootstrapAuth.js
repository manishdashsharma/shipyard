import { useEffect } from 'react';
import { refreshAccessToken } from '../config/api.config.js';
import { useAuthStore } from '../store/auth.store.js';

export default function useBootstrapAuth() {
  useEffect(() => {
    refreshAccessToken().catch(() => useAuthStore.getState().clearSession());
  }, []);
}
