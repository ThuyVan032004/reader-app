import { View } from 'react-native';

import { AppButton, AppPressable, AppText } from '@/components';
import { highlightInk, ReaderControl } from '@/constants';
import type { ReadingPalette } from '@/constants';
import { useTheme } from '@/hooks';

import type { ReaderHighlight } from '../types';
import { styles } from './styles';

export interface HighlightRowProps {
  highlight: ReaderHighlight;
  chapterTitle: string | null;
  palette: ReadingPalette;
  onJump: () => void;
  onDelete: () => void;
}

export function HighlightRow({ highlight, chapterTitle, palette, onJump, onDelete }: HighlightRowProps) {
  const colors = useTheme();

  return (
    <View style={[styles.annotationRow, { backgroundColor: colors.surfaceSunken, borderColor: colors.border }]}>
      <AppPressable onPress={onJump} style={styles.annotationMain}>
        <View style={[styles.annotationSwatch, { backgroundColor: highlightInk(palette, highlight.color) }]} />
        <View style={styles.flex}>
          <AppText variant="small" numberOfLines={3} style={styles.annotationText}>
            “{highlight.quote.replace(/\s+/g, ' ')}”
          </AppText>
          {chapterTitle ? (
            <AppText variant="caption" color="inkMuted">
              {chapterTitle}
            </AppText>
          ) : null}
        </View>
      </AppPressable>
      <AppButton
        iconLeft="trash"
        accessibilityLabel="Delete highlight"
        onPress={onDelete}
        variant="ghost"
        size={ReaderControl.rowButton}
      />
    </View>
  );
}
