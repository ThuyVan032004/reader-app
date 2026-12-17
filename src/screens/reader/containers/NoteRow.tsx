import { View } from 'react-native';

import { AppButton, AppPressable, AppText } from '@/components';
import { ReaderControl } from '@/constants';
import { useTheme } from '@/hooks';

import type { ReaderNote } from '../types';
import { styles } from './styles';

export interface NoteRowProps {
  note: ReaderNote;
  quote?: string;
  chapterTitle: string | null;
  onJump: () => void;
  onDelete: () => void;
}

export function NoteRow({ note, quote, chapterTitle, onJump, onDelete }: NoteRowProps) {
  const colors = useTheme();

  return (
    <View style={[styles.annotationRow, { backgroundColor: colors.surfaceSunken, borderColor: colors.border }]}>
      <AppPressable onPress={onJump} style={styles.annotationMain}>
        <View style={styles.flex}>
          {quote ? (
            <AppText variant="caption" color="inkMuted" numberOfLines={2} style={styles.noteQuote}>
              “{quote.replace(/\s+/g, ' ')}”
            </AppText>
          ) : null}
          <AppText variant="small">{note.content}</AppText>
          {chapterTitle ? (
            <AppText variant="caption" color="inkMuted" style={styles.noteChapter}>
              {chapterTitle}
            </AppText>
          ) : null}
        </View>
      </AppPressable>
      <AppButton
        iconLeft="trash"
        accessibilityLabel="Delete note"
        onPress={onDelete}
        variant="ghost"
        size={ReaderControl.rowButton}
      />
    </View>
  );
}
