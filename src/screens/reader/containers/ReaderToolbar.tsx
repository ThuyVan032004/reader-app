import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppBadge, AppButton } from '@/components';
import { READER_TOOL_OPTIONS, Space } from '@/constants';
import type { ReaderToolSheet, ReadingPalette } from '@/constants';

import type { SheetName } from '../types';
import { styles } from './styles';

export interface ReaderToolbarProps {
  sheet: SheetName;
  bookmarkCount: number;
  annotationCount: number;
  palette: ReadingPalette;
  onOpenSheet: (sheet: ReaderToolSheet) => void;
}

export function ReaderToolbar({ sheet, bookmarkCount, annotationCount, palette, onOpenSheet }: ReaderToolbarProps) {
  const insets = useSafeAreaInsets();

  const badges: Partial<Record<ReaderToolSheet, number>> = {
    bookmarks: bookmarkCount,
    notes: annotationCount,
  };

  return (
    <View style={[styles.toolbarWrap, { paddingBottom: insets.bottom + Space.md }]}>
      <View
        style={[
          styles.toolbar,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
          },
        ]}
      >
        {READER_TOOL_OPTIONS.map((tool) => {
          const active = sheet === tool.sheet;
          return (
            <AppButton
              key={tool.sheet}
              variant="plain"
              iconLeft={tool.icon}
              iconSize={Space.xl}
              label={tool.label}
              tint={active ? palette.accent : palette.text}
              labelStyle={styles.toolLabel}
              accessibilityState={{ selected: active }}
              badge={
                <AppBadge
                  count={badges[tool.sheet]}
                  backgroundColor={palette.accent}
                  textColor={palette.background}
                  style={styles.toolBadge}
                />
              }
              onPress={() => onOpenSheet(tool.sheet)}
              style={[styles.tool, active && { backgroundColor: palette.accentSoft }]}
            />
          );
        })}
      </View>
    </View>
  );
}
