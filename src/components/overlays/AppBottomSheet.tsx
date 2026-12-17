import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppButton } from '../buttons/AppButton';
import { AppText } from '../texts/AppText';

import { Borders, Control, Layout, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';

export interface AppBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  footer?: ReactNode;
  children?: ReactNode;
}

export function AppBottomSheet({ visible, onClose, title, subtitle, footer, children }: AppBottomSheetProps) {
  const colors = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={[styles.root, { backgroundColor: colors.overlay }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close sheet"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.sheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.handle, { backgroundColor: colors.borderStrong }]} />
          <View style={styles.header}>
            <AppText variant="title" style={styles.title}>
              {title}
            </AppText>
            {subtitle ? (
              <AppText variant="small" color="inkMuted" style={styles.subtitle}>
                {subtitle}
              </AppText>
            ) : null}
            <View style={styles.close}>
              <AppButton iconLeft="close" variant="ghost" accessibilityLabel="Close" onPress={onClose} />
            </View>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.body,
              { paddingBottom: footer ? Space.xl + Space.xxs : insets.bottom + Space.sm },
            ]}
          >
            {children}
          </ScrollView>
          {footer ? (
            <View
              style={[
                styles.footer,
                { borderTopColor: colors.border, paddingBottom: insets.bottom + Space.lg + Space.xxs },
              ]}
            >
              {footer}
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    maxWidth: Layout.maxWidth,
    alignSelf: 'center',
    maxHeight: '90%',
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    borderWidth: Borders.thin,
    borderBottomWidth: 0,
    paddingTop: Space.sm,
  },
  handle: {
    alignSelf: 'center',
    width: Control.sheetHandleWidth,
    height: Control.sheetHandleHeight,
    borderRadius: Radius.full,
  },
  header: {
    paddingHorizontal: Space.xl,
    paddingTop: Space.md,
  },
  title: {
    paddingRight: Control.iconButton + Space.md,
  },
  subtitle: {
    marginTop: Space.xxs,
  },
  close: {
    position: 'absolute',
    top: Space.md - Space.xxs,
    right: Space.xl,
  },
  body: {
    paddingHorizontal: Space.xl,
    paddingTop: Space.xxs,
    gap: Space.md,
  },
  footer: {
    borderTopWidth: Borders.thin,
    paddingHorizontal: Space.xl,
    paddingTop: Space.md + Space.xxs,
  },
});
