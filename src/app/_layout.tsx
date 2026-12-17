import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { Appearance, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SplashScreen from 'expo-splash-screen';
import { AppLayout } from '@/components';
import { Palette } from '@/constants';
import { useColorScheme, useDatabaseMigrations } from '@/hooks';
import { BootErrorScreen } from '@/screens';
import { bootstrapSessionAtom, themePreferenceAtom, userAtom } from '@/store';

const lightNavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Palette.light.accent,
    background: Palette.light.canvas,
    card: Palette.light.surface,
    text: Palette.light.ink,
    border: Palette.light.border,
  },
};

const darkNavigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: Palette.dark.accent,
    background: Palette.dark.canvas,
    card: Palette.dark.surface,
    text: Palette.dark.ink,
    border: Palette.dark.border,
  },
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme();
  const preference = useAtomValue(themePreferenceAtom);
  const user = useAtomValue(userAtom);
  const bootstrapSession = useSetAtom(bootstrapSessionAtom);
  const [ready, setReady] = useState(false);
  const { status, failures, retry } = useDatabaseMigrations();
  const dark = scheme === 'dark';
  const booted = ready && status === 'ready';
  const failed = status === 'failed';

  useEffect(() => {
    Appearance.setColorScheme(preference === 'system' ? 'auto' : preference);
  }, [preference]);

  useEffect(() => {
    let cancelled = false;
    void bootstrapSession().finally(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [bootstrapSession]);

  useEffect(() => {
    if (booted || failed) void SplashScreen.hideAsync();
  }, [booted, failed]);

  if (failed || status === 'retrying') {
    return (
      <GestureHandlerRootView style={styles.root}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        <BootErrorScreen retrying={status === 'retrying'} failedAgain={failures >= 2} onRetry={retry} />
      </GestureHandlerRootView>
    );
  }
  if (!booted) return null;

  return (
    <GestureHandlerRootView style={styles.root}>
      <ThemeProvider value={dark ? darkNavigationTheme : lightNavigationTheme}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: dark ? Palette.dark.canvas : Palette.light.canvas },
          }}
          screenLayout={({ route, children }) =>
            route.name === 'auth' ? <AppLayout scroll={false}>{children}</AppLayout> : children
          }
        >
          <Stack.Protected guard={Boolean(user)}>
            <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
            <Stack.Screen name="reader/[id]" options={{ animation: 'slide_from_bottom' }} />
          </Stack.Protected>

          <Stack.Protected guard={!user}>
            <Stack.Screen name="auth" options={{ animation: 'fade' }} />
          </Stack.Protected>
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
