const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error('Missing required env var: EXPO_PUBLIC_API_URL');
}

export const env = { apiUrl };
