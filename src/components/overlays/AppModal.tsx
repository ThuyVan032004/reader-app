import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppButton } from '../buttons/AppButton';
import { AppText } from '../texts/AppText';

import { Borders, Layout, Radius, Shadows, Space } from '@/constants';
import { useTheme } from '@/hooks';

export interface AppModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  onConfirm?: () => void;
  confirmText?: string;
  closeText?: string;
}

export function AppModal({ visible, onClose, title, children, onConfirm, confirmText, closeText }: AppModalProps) {
  const colors = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View style={[styles.root, { backgroundColor: colors.overlay }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close modal"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          {title ? <AppText variant="title">{title}</AppText> : null}
          {children}
          <View style={styles.actions}>
            {onConfirm ? <AppButton label={confirmText} onPress={onConfirm} /> : null}
            <AppButton label={closeText} onPress={onClose} variant="secondary" />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Space.xl,
  },
  card: {
    width: '100%',
    maxWidth: Layout.modalMaxWidth,
    borderRadius: Radius.xl,
    borderWidth: Borders.thin,
    padding: Space.xl,
    gap: Space.md,
    ...Shadows.card,
  },
  actions: {
    gap: Space.sm,
    marginTop: Space.sm,
  },
});
