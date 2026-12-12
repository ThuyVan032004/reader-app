import { Platform, StyleSheet } from 'react-native';

export const Palette = {
  light: {
    canvas: '#FBF7EF',
    canvasAlt: '#F5EEE0',
    surface: '#FFFCF5',
    surfaceRaised: '#FFFFFF',
    surfaceSunken: '#F1E9D9',
    border: '#E8DFCE',
    borderStrong: '#D6C9B1',
    ink: '#2C2721',
    inkSoft: '#5B5347',
    inkMuted: '#8B8072',
    accent: '#B2522E',
    accentInk: '#FFFFFF',
    accentSoft: '#F7E4D8',
    sage: '#5C7A5F',
    sageSoft: '#E6EDE0',
    amber: '#A9741F',
    amberSoft: '#F8ECD2',
    rose: '#A95F6D',
    roseSoft: '#F5E1E5',
    danger: '#B23B2C',
    dangerSoft: '#F8E2DD',
    overlay: 'rgba(44, 39, 33, 0.42)',
    progressTrack: '#EDE4D2',
    highlightAmber: '#F5E2A4',
    highlightSage: '#D8E7CC',
    highlightRose: '#F2D4DA',
    shadow: '#3A2E1F',
  },
  dark: {
    canvas: '#15130F',
    canvasAlt: '#1B1813',
    surface: '#1E1A15',
    surfaceRaised: '#262119',
    surfaceSunken: '#110F0C',
    border: '#332D24',
    borderStrong: '#4A4234',
    ink: '#F1EADF',
    inkSoft: '#C2B7A7',
    inkMuted: '#8E8374',
    accent: '#E08A5F',
    accentInk: '#2A140A',
    accentSoft: '#3A2419',
    sage: '#9DB79B',
    sageSoft: '#263126',
    amber: '#E0B562',
    amberSoft: '#3A2F1B',
    rose: '#D79AA6',
    roseSoft: '#382429',
    danger: '#E4897B',
    dangerSoft: '#3A211D',
    overlay: 'rgba(0, 0, 0, 0.62)',
    progressTrack: '#332C22',
    highlightAmber: '#5C4A1D',
    highlightSage: '#2F3D28',
    highlightRose: '#43272E',
    shadow: '#000000',
  },
} as const;

export const ReaderPalettes = {
  paper: {
    background: '#FCF8EF',
    surface: '#F4ECDD',
    text: '#302A22',
    textSoft: '#5F5648',
    textMuted: '#8A7F6F',
    border: '#E5DAC6',
    accent: '#B2522E',
    accentSoft: '#F6E3D6',
    highlightAmber: '#F5E2A4',
    highlightSage: '#D8E7CC',
    highlightRose: '#F2D4DA',
    noteSurface: '#F7F0E2',
  },
  sepia: {
    background: '#F7EFDF',
    surface: '#F0E5D2',
    text: '#3A2E1F',
    textSoft: '#6B5941',
    textMuted: '#7C6A55',
    border: '#E1D2B7',
    accent: '#8E5A2B',
    accentSoft: '#EFE0C6',
    highlightAmber: '#EFDDA6',
    highlightSage: '#DCE7C9',
    highlightRose: '#EFD8DC',
    noteSurface: '#F2E7D3',
  },
  night: {
    background: '#14120F',
    surface: '#211D17',
    text: '#D8CFC1',
    textSoft: '#B0A594',
    textMuted: '#8A7F6F',
    border: '#332D24',
    accent: '#E08A5F',
    accentSoft: '#33231A',
    highlightAmber: '#5C4A1D',
    highlightSage: '#2F3D28',
    highlightRose: '#43272E',
    noteSurface: '#1C1813',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});

export const InputType = {
  search: { fontSize: 15, lineHeight: 21 },
  field: { fontSize: 16, lineHeight: 22 },
} as const;

export const PillType = {
  fontSize: 11,
} as const;

export const TabType = {
  fontSize: 10.5,
  lineHeight: 14,
  letterSpacing: 0.1,
} as const;

export const ScrollSelectType = {
  side: { fontSize: 13, lineHeight: 16 },
  current: { fontSize: 17, lineHeight: 22 },
} as const;

export const Space = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 56,
} as const;

export const Radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  full: 999,
} as const;

export const Borders = {
  hairline: StyleSheet.hairlineWidth,
  thin: 1,
  strong: 1.5,
} as const;

export const Control = {
  button: 48,
  buttonLarge: 54,
  iconButton: 44,
  buttonIcon: 18,
  iconButtonIcon: 20,
  badge: 14,
  badgePadding: 3,
  chip: 38,
  search: 48,
  field: 54,
  segmented: 46,
  tabBar: 68,
  tabItemWidth: 80,
  tabItemHeight: 50,
  tabIcon: 22,
  sheetHandleWidth: 40,
  sheetHandleHeight: 4,
  scrollSelect: 68,
  scrollSelectIcon: 16,
} as const;

export const Opacity = {
  pressed: 0.72,
  pressedSoft: 0.82,
  disabled: 0.55,
  muted: 0.75,
  pressedChip: 0.78,
  faint: 0.4,
} as const;

export const Shadows = {
  card: {
    shadowColor: '#3A2E1F',
    shadowOpacity: 0.07,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  floating: {
    shadowColor: '#2A2015',
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
} as const;

export const Motion = {
  quick: 160,
  base: 240,
  gentle: 420,
  pressScale: 0.99,
} as const;

export const Layout = {
  gutter: Space.xl,
  maxWidth: 720,
  readingMaxWidth: 680,
  tabBarClearance: 120,
  modalMaxWidth: 420,
} as const;
