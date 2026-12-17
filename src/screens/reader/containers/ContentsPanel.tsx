import { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon, AppPressable, AppText } from '@/components';
import { ReaderControl, ReaderLayout, ReaderType, Space } from '@/constants';
import { useTheme } from '@/hooks';

import { findTocPath } from '../engine';
import type { ReaderPosition, TocEntry } from '../types';
import { OutlineRow } from './OutlineRow';
import { pluralize, countSections } from '../reader.helper';
import { styles } from './styles';

export interface ContentsPanelProps {
  toc: TocEntry[];
  position: ReaderPosition;
  onSelect: (target: ReaderPosition) => void;
}

export function ContentsPanel({ toc, position, onSelect }: ContentsPanelProps) {
  const colors = useTheme();
  const { height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const activePath = findTocPath(toc, position).map((entry) => entry.id);
  const [currentChapterId, currentSectionId, currentSubsectionId] = activePath;
  const [expandedChapter, setExpandedChapter] = useState<string | undefined>(currentChapterId);
  const [expandedSection, setExpandedSection] = useState<string | undefined>(currentSectionId);

  function toggleChapter(chapter: TocEntry) {
    if (chapter.children.length === 0) {
      onSelect(chapter.target);
      return;
    }
    setExpandedChapter((value) => (value === chapter.id ? undefined : chapter.id));
  }

  function toggleSection(section: TocEntry) {
    if (section.children.length === 0) {
      onSelect(section.target);
      return;
    }
    setExpandedSection((value) => (value === section.id ? undefined : section.id));
  }

  if (toc.length === 0) {
    return (
      <View style={styles.sheetEmpty}>
        <AppIcon name="contents" size={ReaderControl.emptyIcon} color={colors.inkMuted} />
        <AppText variant="smallStrong">No table of contents</AppText>
        <AppText variant="caption" color="inkMuted" style={styles.center}>
          This book doesn&apos;t include a table of contents.
        </AppText>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.contentsPanel,
        {
          minHeight:
            windowHeight - ReaderLayout.contentsSheetTop - ReaderLayout.contentsSheetHeader - insets.bottom - Space.sm,
        },
      ]}
    >
      {toc.map((chapter, index) => {
        const hasSections = chapter.children.length > 0;
        const expanded = hasSections && expandedChapter === chapter.id;
        const current = chapter.id === currentChapterId;
        const tinted = current || expanded;

        return (
          <View key={chapter.id}>
            <AppPressable
              accessibilityState={{ selected: current, expanded }}
              onPress={() => toggleChapter(chapter)}
              style={[
                styles.contentsChapter,
                {
                  backgroundColor: tinted ? colors.accentSoft : colors.surfaceSunken,
                  borderColor: tinted ? colors.accent : colors.border,
                },
              ]}
            >
              <View style={[styles.chapterNumber, { backgroundColor: tinted ? colors.accent : colors.surface }]}>
                <AppText variant="smallStrong" color={tinted ? 'accentInk' : 'inkSoft'}>
                  {index + 1}
                </AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="bodyStrong" numberOfLines={1}>
                  {chapter.title}
                </AppText>
                {hasSections ? (
                  <AppText style={[ReaderType.outlineMeta, { color: colors.inkMuted }]} numberOfLines={1}>
                    {pluralize(countSections(chapter), 'section')}
                  </AppText>
                ) : null}
              </View>
              <AppIcon
                name={expanded ? 'down' : 'forward'}
                size={ReaderControl.outlineChevron}
                color={expanded ? colors.accent : colors.inkMuted}
              />
            </AppPressable>

            {expanded
              ? chapter.children.map((section) => {
                  const hasSubsections = section.children.length > 0;
                  const sectionOpen = hasSubsections && expandedSection === section.id;
                  return (
                    <View key={section.id}>
                      <OutlineRow
                        title={section.title}
                        current={section.id === currentSectionId && !currentSubsectionId}
                        expanded={hasSubsections ? sectionOpen : undefined}
                        onPress={() => toggleSection(section)}
                      />
                      {sectionOpen
                        ? section.children.map((subsection) => (
                            <OutlineRow
                              key={subsection.id}
                              title={subsection.title}
                              current={subsection.id === currentSubsectionId}
                              nested
                              onPress={() => onSelect(subsection.target)}
                            />
                          ))
                        : null}
                    </View>
                  );
                })
              : null}
          </View>
        );
      })}
    </View>
  );
}
