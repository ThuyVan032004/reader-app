import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Layout, Space } from '@/constants';
import { useTheme } from '@/hooks';

export interface AppLayoutProps {
  children: ReactNode;
  scroll?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  scrollProps?: Omit<ScrollViewProps, 'contentContainerStyle' | 'style'>;
}

export function AppLayout({ children, scroll = true, contentContainerStyle, style, scrollProps }: AppLayoutProps) {
  const colors = useTheme();

  return (
    <KeyboardAvoidingView
      behavior={scroll ? 'padding' : 'position'}
      style={[styles.root, { backgroundColor: colors.canvas }, style]}
      contentContainerStyle={styles.flex}
    >
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        {scroll ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentInsetAdjustmentBehavior="automatic"
            keyboardShouldPersistTaps="handled"
            {...scrollProps}
            style={styles.scroll}
            contentContainerStyle={[styles.content, { paddingBottom: Layout.tabBarClearance }, contentContainerStyle]}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.content, styles.flex, contentContainerStyle]}>{children}</View>
        )}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: Layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: Layout.gutter,
    paddingTop: Space.md,
  },
});
