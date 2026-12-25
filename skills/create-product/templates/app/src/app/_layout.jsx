import '../../global.css';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CapsuleButton from '../components/ui/CapsuleButton.jsx';
import StateMessage from '../components/ui/StateMessage.jsx';
import { queryClient } from '../config/query.js';
import useBootstrapAuth from '../hooks/useBootstrapAuth.js';
import { EAuthStatus, useAuthStore } from '../store/auth.store.js';
import { appFonts } from '../theme/fonts.js';
import palette from '../theme/palette.json';

SplashScreen.preventAutoHideAsync();

const screenOptions = { headerShown: false, contentStyle: { backgroundColor: palette.ground } };

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(appFonts);
  const { failed, retry } = useBootstrapAuth();
  const status = useAuthStore((state) => state.status);
  const loading = status === EAuthStatus.LOADING;
  const ready = (fontsLoaded || Boolean(fontError)) && (!loading || failed);

  useEffect(() => {
    if (ready) {
      SplashScreen.hide();
    }
  }, [ready]);

  if (loading) {
    return (
      <View className="flex-1 justify-center bg-ground">
        {failed ? (
          <StateMessage
            icon="cloud-off"
            title="No connection"
            body="Check your internet and try again."
          >
            <CapsuleButton icon="refresh" title="Try again" onPress={retry} />
          </StateMessage>
        ) : (
          <ActivityIndicator color={palette.accent} />
        )}
      </View>
    );
  }

  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="dark" />
          <Stack screenOptions={screenOptions}>
            <Stack.Protected guard={status === EAuthStatus.SIGNED_IN}>
              <Stack.Screen name="(tabs)" />
            </Stack.Protected>
            <Stack.Protected guard={status === EAuthStatus.SIGNED_OUT}>
              <Stack.Screen name="(auth)" />
            </Stack.Protected>
          </Stack>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
