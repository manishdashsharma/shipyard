import * as SecureStore from 'expo-secure-store';

const KEY = '__SLUG__.refreshToken';

export const readRefreshToken = () => SecureStore.getItemAsync(KEY);

export const saveRefreshToken = (token) => SecureStore.setItemAsync(KEY, token);

export const clearRefreshToken = () => SecureStore.deleteItemAsync(KEY);
