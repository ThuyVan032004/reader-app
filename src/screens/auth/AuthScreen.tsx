import { useSetAtom } from 'jotai';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as yup from 'yup';

import { AppButton, AppCard, AppForm, AppIcon, AppSegmentedControl, AppText, AppTextInput } from '@/components';
import { Layout, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { signInAtom } from '@/store';
import type { Mode } from '@/types';

interface AuthFields {
  username: string;
  password: string;
}

const authSchema = yup.object({
  username: yup.string().trim().required('Username is required.').min(5, 'Username needs at least 5 characters.'),
  password: yup.string().required('Password is required.').min(8, 'Password needs at least 8 characters.'),
});

const authDefaultValues: AuthFields = {
  username: '',
  password: '',
};

export function AuthScreen() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>('login');
  const signIn = useSetAtom(signInAtom);

  const submitAuth = (values: AuthFields) => {
    void signIn({ ...values, mode });
  };

  return (
    <View style={styles.content}>
      <View
        style={[
          styles.blob,
          styles.blobTop,
          { top: AuthMetrics.blobTopY - insets.top - Space.md, backgroundColor: colors.accentSoft },
        ]}
      />
      <View style={[styles.blob, styles.blobBottom, { backgroundColor: colors.sageSoft }]} />

      <View style={styles.brand}>
        <View style={[styles.mark, { backgroundColor: colors.accent }]}>
          <AppIcon name="book" size={AuthMetrics.markIconSize} color={colors.accentInk} />
        </View>
        <AppText variant="title" color="ink" style={styles.brandTitle}>
          Margin
        </AppText>
      </View>

      <View style={styles.hero}>
        <AppText variant="display" color="ink">
          {mode === 'login' ? 'Welcome\nback.' : 'A shelf of your own.'}
        </AppText>
        <AppText variant="body" color="inkSoft">
          {mode === 'login'
            ? 'Your book is where you left it. Pick up a page before the day gets loud.'
            : 'Choose a username and password to start your shelf.'}
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <AppForm<AuthFields> schema={authSchema} defaultValues={authDefaultValues} onSubmit={submitAuth}>
          {(submit) => (
            <>
              <AppSegmentedControl
                accessibilityLabel="Log in or sign up"
                values={['Log in', 'Sign up']}
                selectedIndex={mode === 'login' ? 0 : 1}
                onChange={(index) => setMode(index === 0 ? 'login' : 'register')}
              />

              <AppTextInput
                name="username"
                label="Username"
                icon="person"
                placeholder="username"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
                textContentType="username"
              />
              <AppTextInput
                name="password"
                label="Password"
                icon="lock"
                placeholder="at least 8 characters"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="current-password"
                textContentType="password"
                returnKeyType="go"
              />

              <AppButton onPress={submit} label={mode === 'login' ? 'Log in' : 'Create account'} iconRight="forward" />
            </>
          )}
        </AppForm>
      </AppCard>
    </View>
  );
}

const AuthMetrics = {
  blobOpacity: 0.55,
  blobTopSize: 280,
  blobTopRight: -100,
  blobTopY: -150,
  blobBottomSize: 340,
  blobBottomLeft: -190,
  blobBottom: -126,
  markSize: 44,
  markIconSize: 22,
  brandTracking: -0.4,
} as const;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: Space.huge,
  },
  blob: {
    position: 'absolute',
    opacity: AuthMetrics.blobOpacity,
  },
  blobTop: {
    right: AuthMetrics.blobTopRight - Layout.gutter,
    width: AuthMetrics.blobTopSize,
    height: AuthMetrics.blobTopSize,
    borderRadius: AuthMetrics.blobTopSize / 2,
  },
  blobBottom: {
    bottom: AuthMetrics.blobBottom,
    left: AuthMetrics.blobBottomLeft - Layout.gutter,
    width: AuthMetrics.blobBottomSize,
    height: AuthMetrics.blobBottomSize,
    borderRadius: AuthMetrics.blobBottomSize / 2,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.lg,
  },
  brandTitle: {
    letterSpacing: AuthMetrics.brandTracking,
  },
  mark: {
    width: AuthMetrics.markSize,
    height: AuthMetrics.markSize,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    gap: Space.lg,
  },
  card: {
    borderRadius: Radius.xxl,
    padding: Space.xl,
    gap: Space.xl,
  },
});
