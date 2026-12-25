import { create } from 'zustand';

export const EAuthStatus = {
  LOADING: 'loading',
  SIGNED_IN: 'signedIn',
  SIGNED_OUT: 'signedOut',
};

export const useAuthStore = create((set) => ({
  status: EAuthStatus.LOADING,
  accessToken: null,
  setAccessToken: (accessToken) => set({ status: EAuthStatus.SIGNED_IN, accessToken }),
  clearSession: () => set({ status: EAuthStatus.SIGNED_OUT, accessToken: null }),
}));

export const readAccessToken = () => useAuthStore.getState().accessToken;
