import { useState } from 'react';
import { View } from 'react-native';

import { AppIcon, AppSegmentedControl, AppText } from '@/components';
import type { ReadingPalette } from '@/constants';
import { ReaderControl } from '@/constants';
import { useTheme } from '@/hooks';

import { findChapterTitle, positionOfAnchor, positionOfNote } from '../engine';
import type { NotesTab, ReaderHighlight, ReaderNote, ReaderPosition, TocEntry } from '../types';
import { HighlightRow } from './HighlightRow';
import { NoteRow } from './NoteRow';
import { quoteForNote } from '../reader.helper';
import { styles } from './styles';

export interface AnnotationsPanelProps {
  highlights: ReaderHighlight[];
  notes: ReaderNote[];
  toc: TocEntry[];
  palette: ReadingPalette;
  onJump: (position: ReaderPosition) => void;
  onDeleteHighlight: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export function AnnotationsPanel({
  highlights,
  notes,
  toc,
  palette,
  onJump,
  onDeleteHighlight,
  onDeleteNote,
}: AnnotationsPanelProps) {
  const colors = useTheme();
  const [tab, setTab] = useState<NotesTab>('highlights');

  return (
    <>
      <AppSegmentedControl
        accessibilityLabel="Annotations filter"
        values={[`Highlights ${highlights.length}`, `Notes ${notes.length}`]}
        selectedIndex={tab === 'highlights' ? 0 : 1}
        onChange={(index) => setTab(index === 0 ? 'highlights' : 'notes')}
      />

      {tab === 'highlights' ? (
        highlights.length === 0 ? (
          <View style={styles.sheetEmpty}>
            <AppIcon name="highlight" size={ReaderControl.emptyIcon} color={colors.inkMuted} />
            <AppText variant="smallStrong">No highlights yet</AppText>
            <AppText variant="caption" color="inkMuted" style={styles.center}>
              Press and drag across a passage, then pick one of three muted inks.
            </AppText>
          </View>
        ) : (
          highlights.map((highlight) => (
            <HighlightRow
              key={highlight.id}
              highlight={highlight}
              chapterTitle={findChapterTitle(toc, positionOfAnchor(highlight.anchor))}
              palette={palette}
              onJump={() => onJump(positionOfAnchor(highlight.anchor))}
              onDelete={() => onDeleteHighlight(highlight.id)}
            />
          ))
        )
      ) : notes.length === 0 ? (
        <View style={styles.sheetEmpty}>
          <AppIcon name="notes" size={ReaderControl.emptyIcon} color={colors.inkMuted} />
          <AppText variant="smallStrong">No notes yet</AppText>
          <AppText variant="caption" color="inkMuted" style={styles.center}>
            Press and drag across a passage to leave a thought in the margin.
          </AppText>
        </View>
      ) : (
        notes.map((note) => {
          const position = positionOfNote(note.anchor, highlights);
          return (
            <NoteRow
              key={note.id}
              note={note}
              quote={quoteForNote(note, highlights)}
              chapterTitle={findChapterTitle(toc, position)}
              onJump={() => {
                if (position) onJump(position);
              }}
              onDelete={() => onDeleteNote(note.id)}
            />
          );
        })
      )}
    </>
  );
}
