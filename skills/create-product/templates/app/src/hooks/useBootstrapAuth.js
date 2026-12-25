import { useEffect, useState } from 'react';
import { refreshAccessToken } from '../config/api.config.js';

export default function useBootstrapAuth() {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    refreshAccessToken().catch(() => setFailed(true));
  }, [attempt]);

  const retry = () => {
    setFailed(false);
    setAttempt((current) => current + 1);
  };

  return { failed, retry };
}
