import { View } from 'react-native';

import { AppButton, AppChip, AppIcon, AppPressable, AppText } from '@/components';
import type { ReadingPalette } from '@/constants';
import {
  LINE_SPACING_OPTIONS,
  Opacity,
  READER_THEME_OPTIONS,
  ReaderControl,
  ReaderLayout,
  ReaderReading,
  readerThemePalettes,
  Space,
} from '@/constants';
import { useTheme } from '@/hooks';
import type { ReaderTheme } from '@/types';

import { styles } from './styles';

export interface AppearancePanelProps {
  themeName: ReaderTheme;
  reflow: boolean;
  fontSize: number;
  lineSpacing: number;
  palette: ReadingPalette;
  onThemeChange: (theme: ReaderTheme) => void;
  onFontSizeChange: (fontSize: number) => void;
  onLineSpacingChange: (value: number) => void;
}

export function AppearancePanel({
  themeName,
  reflow,
  fontSize,
  lineSpacing,
  palette,
  onThemeChange,
  onFontSizeChange,
  onLineSpacingChange,
}: AppearancePanelProps) {
  const colors = useTheme();
  const lockedStyle = reflow ? undefined : { opacity: Opacity.disabled };

  function changeFontSize(delta: number) {
    onFontSizeChange(Math.min(ReaderReading.fontSizeMax, Math.max(ReaderReading.fontSizeMin, fontSize + delta)));
  }

  return (
    <>
      {!reflow ? (
        <AppText variant="caption" color="inkMuted">
          This PDF keeps its original pages, so page theme, text size, and line spacing stay as printed.
        </AppText>
      ) : null}

      <AppText variant="label" color="inkMuted">
        Page theme
      </AppText>
      <View style={styles.themeRow}>
        {READER_THEME_OPTIONS.map((option) => {
          const preview = readerThemePalettes[option.value];
          const active = themeName === option.value;
          return (
            <AppPressable
              key={option.value}
              accessibilityState={{ selected: active }}
              disabled={!reflow}
              onPress={() => onThemeChange(option.value)}
              style={[
                styles.themeOption,
                {
                  backgroundColor: preview.background,
                  borderColor: active ? colors.accent : colors.border,
                  borderWidth: active ? ReaderLayout.activeBorderWidth : undefined,
                },
              ]}
            >
              <AppText style={[styles.themeAa, { color: preview.text }]}>Aa</AppText>
              <View style={styles.themeLabelRow}>
                <AppIcon name={option.icon} size={Space.md} color={preview.textSoft} />
                <AppText style={[styles.themeLabel, { color: preview.textSoft }]}>{option.label}</AppText>
              </View>
              {active ? (
                <View style={[styles.themeCheck, { backgroundColor: colors.accent }]}>
                  <AppIcon name="check" size={Space.sm + Space.xxs} color={colors.accentInk} />
                </View>
              ) : null}
            </AppPressable>
          );
        })}
      </View>

      <View style={[styles.stepperRow, { borderColor: colors.border }, lockedStyle]}>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">Text size</AppText>
          <AppText variant="caption" color="inkMuted">
            Serif, {fontSize}pt
          </AppText>
        </View>
        <View style={styles.stepperControls}>
          <AppButton
            iconLeft="minus"
            accessibilityLabel="Smaller text"
            variant="surface"
            disabled={!reflow}
            onPress={() => changeFontSize(-1)}
            size={ReaderControl.stepperButton}
          />
          <AppText variant="bodyStrong" style={styles.stepperValue}>
            {fontSize}
          </AppText>
          <AppButton
            iconLeft="add"
            accessibilityLabel="Larger text"
            variant="surface"
            disabled={!reflow}
            onPress={() => changeFontSize(1)}
            size={ReaderControl.stepperButton}
          />
        </View>
      </View>

      <AppText variant="label" color="inkMuted">
        Line spacing
      </AppText>
      <View style={[styles.chipWrap, lockedStyle]}>
        {LINE_SPACING_OPTIONS.map((option) => (
          <AppChip
            key={option.label}
            label={option.label}
            selected={Math.abs(lineSpacing - option.value) < 0.01}
            onPress={reflow ? () => onLineSpacingChange(option.value) : undefined}
          />
        ))}
      </View>

      <View style={[styles.preview, { backgroundColor: palette.background, borderColor: palette.border }]}>
        <AppText
          variant="reading"
          style={{
            fontSize,
            lineHeight: fontSize * lineSpacing,
            color: palette.text,
          }}
        >
          A page is a small room you can enter without knocking. Adjust it until the words disappear and only the
          reading remains.
        </AppText>
      </View>

      <AppText variant="caption" color="inkMuted">
        The page opens on Night in dark mode and Paper in light mode. A theme you pick here stays until you close the
        book.
      </AppText>
    </>
  );
}
