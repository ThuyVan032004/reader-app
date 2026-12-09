import { yupResolver } from '@hookform/resolvers/yup';
import { useSetAtom } from 'jotai';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import * as yup from 'yup';

import { AppButton, AppCard, AppIcon, AppSegmentedControl, AppText, AppTextInput } from '@/components';
import { Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { signInAtom } from '@/store';
import type { Mode } from '@/types';

type AuthFields = {
  username: string;
  password: string;
};

export function AuthScreen() {
  const colors = useTheme();
  const [mode, setMode] = useState<Mode>('login');
  const schema = yup.object({
    username: yup.string().trim().min(5, 'Username needs at least 5 characters.').required('Username is required.'),
    password: yup.string().min(8, 'Password needs at least 8 characters.').required('Password is required.'),
  });

  const defaultValues: AuthFields = {
    username: '',
    password: '',
  };
  const { register, getValues, formState } = useForm<AuthFields>({
    defaultValues,
    resolver: yupResolver(schema),
  });
  const signIn = useSetAtom(signInAtom);

  const onSubmit = () => {
    void signIn({ ...getValues(), mode });
  };

  return (
    <View style={styles.content}>
      <View style={[styles.blob, styles.blobTop, { backgroundColor: colors.accent }]} />
      <View style={[styles.blob, styles.blobBottom, { backgroundColor: colors.sage }]} />

      <View style={styles.brand}>
        <View style={[styles.mark, { backgroundColor: colors.accent }]}>
          <AppIcon name="book" color={colors.accentInk} />
        </View>
        <AppText variant="title" color="ink">
          Margin
        </AppText>
      </View>

      <View style={styles.hero}>
        <AppText variant="display" color="ink">
          {mode === 'login' ? 'Welcome back.' : 'A shelf of your own.'}
        </AppText>
        <AppText variant="body" color="inkSoft">
          {mode === 'login'
            ? 'Your book is where you left it. Pick up a page before the day gets loud.'
            : 'Choose a username and password to start your shelf.'}
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <AppSegmentedControl
          accessibilityLabel="Log in or sign up"
          values={['Log in', 'Sign up']}
          selectedIndex={mode === 'login' ? 0 : 1}
          onChange={(index) => setMode(index === 0 ? 'login' : 'register')}
        />

        <AppTextInput
          label="Username"
          icon="person"
          placeholder="username"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          textContentType="username"
          {...register('username')}
          error={formState.errors.username?.message}
        />
        <AppTextInput
          label="Password"
          icon="lock"
          placeholder="at least 8 characters"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="go"
          {...register('password')}
          error={formState.errors.password?.message}
        />

        <AppButton
          label={mode === 'login' ? 'Log in' : 'Create account'}
          iconRight="forward"
          style={styles.submit}
          onPress={onSubmit}
        />
      </AppCard>
    </View>
  );
}

const AuthMetrics = {
  blobOpacity: 0.14,
} as const;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: Space.xxl,
  },
  blob: {
    position: 'absolute',
    width: Space.giant * 4,
    height: Space.giant * 4,
    borderRadius: Radius.full,
    opacity: AuthMetrics.blobOpacity,
  },
  blobTop: { top: -Space.giant, right: -Space.giant },
  blobBottom: { bottom: -Space.giant, left: -Space.giant },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
  },
  mark: {
    width: Space.huge,
    height: Space.huge,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    gap: Space.md,
  },
  card: {
    gap: Space.lg,
  },
  submit: {
    minHeight: Space.giant,
    borderRadius: Radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
