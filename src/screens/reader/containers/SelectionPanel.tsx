import { useState, type Dispatch, type SetStateAction } from 'react';
import { View } from 'react-native';
import * as yup from 'yup';

import { AppButton, AppForm, AppIcon, AppPressable, AppText, AppTextInput } from '@/components';
import type { ReadingPalette } from '@/constants';
import { HIGHLIGHT_OPTIONS, highlightInk, Space, textStyles } from '@/constants';
import { useTheme } from '@/hooks';
import type { HighlightColor } from '@/types';

import type { ReaderBook, ReaderHighlight, ReaderNote, TextSelection } from '../types';
import { createId, noteFormDefaults, noteMatchesTextSelection, standaloneNoteAnchor } from '../reader.helper';
import { styles } from './styles';

const noteSchema = yup.object({
  content: yup.string().trim().required('Write a note first.'),
});

export interface SelectionPanelProps {
  book: Pick<ReaderBook, 'id' | 'format'>;
  textSelection: TextSelection | null;
  highlightEnabled: boolean;
  highlights: ReaderHighlight[];
  notes: ReaderNote[];
  palette: ReadingPalette;
  onHighlightsChange: Dispatch<SetStateAction<ReaderHighlight[]>>;
  onNotesChange: Dispatch<SetStateAction<ReaderNote[]>>;
  onRemoveHighlight: (id: string) => void;
  onRemoveNote: (id: string) => void;
  onClose: () => void;
}

export function SelectionPanel({
  book,
  textSelection,
  highlightEnabled,
  highlights,
  notes,
  palette,
  onHighlightsChange,
  onNotesChange,
  onRemoveHighlight,
  onRemoveNote,
  onClose,
}: SelectionPanelProps) {
  const colors = useTheme();
  const [editingNote, setEditingNote] = useState(false);

  if (!textSelection) return null;

  const selectedHighlight = textSelection.highlightId
    ? highlights.find((item) => item.id === textSelection.highlightId)
    : undefined;
  const selectedNote = notes.find((item) =>
    noteMatchesTextSelection(item, textSelection, selectedHighlight?.id ?? null)
  );

  function applyHighlight(color: HighlightColor) {
    if (!textSelection || !highlightEnabled) return;
    if (selectedHighlight) {
      onHighlightsChange((items) =>
        items.map((item) => (item.id === selectedHighlight.id ? { ...item, color } : item))
      );
    } else {
      onHighlightsChange((items) => [
        ...items,
        {
          id: createId('h'),
          bookId: book.id,
          anchor: textSelection.anchor,
          quote: textSelection.quote,
          contextBefore: textSelection.contextBefore,
          contextAfter: textSelection.contextAfter,
          color,
        },
      ]);
    }
    onClose();
  }

  function saveNote({ content }: Pick<ReaderNote, 'content'>) {
    const text = content.trim();
    if (!textSelection || !text) return;
    if (selectedNote) {
      onNotesChange((items) => items.map((item) => (item.id === selectedNote.id ? { ...item, content: text } : item)));
    } else {
      const anchor: ReaderNote['anchor'] = selectedHighlight
        ? { kind: 'highlight', highlightId: selectedHighlight.id }
        : standaloneNoteAnchor(book, textSelection);
      onNotesChange((items) => [...items, { id: createId('n'), bookId: book.id, anchor, content: text }]);
    }
    onClose();
  }

  function removeNote(id: string) {
    onRemoveNote(id);
    setEditingNote(false);
  }

  return (
    <>
      <View style={[styles.quoteBox, { backgroundColor: palette.background, borderColor: palette.border }]}>
        <AppText style={[styles.quoteText, { color: palette.text, borderLeftColor: palette.accent }]}>
          {textSelection.quote.replace(/\s+/g, ' ')}
        </AppText>
      </View>

      <AppText variant="label" color="inkMuted">
        Highlight
      </AppText>
      <View style={styles.swatchRow}>
        {HIGHLIGHT_OPTIONS.map((option) => {
          const active = selectedHighlight?.color === option.value;
          return (
            <AppPressable
              key={option.value}
              accessibilityLabel={option.label}
              accessibilityState={{ selected: active }}
              disabled={!highlightEnabled}
              onPress={() => applyHighlight(option.value)}
              style={[
                styles.swatch,
                {
                  backgroundColor: highlightInk(palette, option.value),
                  borderColor: active ? palette.accent : palette.border,
                },
              ]}
            >
              {active ? (
                <AppIcon name="check" size={Space.lg + Space.xxs} color={palette.text} />
              ) : (
                <View style={[styles.swatchDot, { backgroundColor: palette.textMuted }]} />
              )}
            </AppPressable>
          );
        })}
        {selectedHighlight ? (
          <AppButton
            variant="plain"
            iconLeft="trash"
            iconSize={Space.lg}
            label="Remove"
            tint={colors.danger}
            labelStyle={textStyles.caption}
            onPress={() => onRemoveHighlight(selectedHighlight.id)}
            style={styles.removeHighlight}
          />
        ) : null}
      </View>

      {!highlightEnabled ? (
        <AppText variant="caption" color="inkMuted">
          Highlights work in text books only. You can still leave a note here.
        </AppText>
      ) : null}

      <View style={[styles.noteSection, { borderTopColor: colors.border }]}>
        <View style={styles.noteHeader}>
          <AppText variant="bodyStrong">Your note</AppText>
          {selectedNote && !editingNote ? (
            <AppButton
              variant="plain"
              label="Edit"
              tint={colors.accent}
              labelStyle={textStyles.caption}
              hitSlop={Space.sm}
              onPress={() => setEditingNote(true)}
              style={styles.noteEdit}
            />
          ) : null}
        </View>

        {selectedNote && !editingNote ? (
          <View
            style={[
              styles.noteCard,
              {
                backgroundColor: colors.surfaceSunken,
                borderColor: colors.border,
              },
            ]}
          >
            <AppIcon name="notes" size={Space.lg} color={colors.inkMuted} />
            <AppText variant="small" color="inkSoft" style={styles.flex}>
              {selectedNote.content}
            </AppText>
          </View>
        ) : editingNote || !selectedNote ? (
          <>
            {!editingNote ? (
              <AppButton label="Add a note" variant="secondary" iconLeft="notes" onPress={() => setEditingNote(true)} />
            ) : (
              <AppForm<Pick<ReaderNote, 'content'>>
                schema={noteSchema}
                defaultValues={noteFormDefaults(selectedNote)}
                onSubmit={saveNote}
              >
                {(submit) => (
                  <>
                    <AppTextInput
                      name="content"
                      placeholder="What stood out?"
                      multiline
                      autoFocus
                      accessibilityLabel="Note content"
                      fieldStyle={styles.noteField}
                      style={styles.noteInput}
                    />
                    <AppButton label={selectedNote ? 'Save changes' : 'Save note'} iconLeft="check" onPress={submit} />
                  </>
                )}
              </AppForm>
            )}
          </>
        ) : null}

        {selectedNote ? (
          <AppButton
            variant="plain"
            iconLeft="trash"
            iconSize={Space.md + Space.xxs}
            label="Delete note"
            tint={colors.danger}
            labelStyle={textStyles.caption}
            onPress={() => removeNote(selectedNote.id)}
            style={styles.deleteNote}
          />
        ) : null}
      </View>
    </>
  );
}
