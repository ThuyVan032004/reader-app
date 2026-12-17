import { router } from 'expo-router';

export interface BookCoverTheme {
  from: string;
  to: string;
  ink: string;
  accent: string;
  motif: 'sun' | 'arch' | 'lines' | 'orbit';
}

const COVER_THEMES: Record<string, BookCoverTheme> = {
  sun: { from: '#E8D9BE', to: '#D3BE97', ink: '#3D3427', accent: '#B2522E', motif: 'sun' },
  arch: { from: '#7C4B3A', to: '#4A2A20', ink: '#F7E7D2', accent: '#E9B98C', motif: 'arch' },
  lines: { from: '#CBD9DF', to: '#9FB6C2', ink: '#1F3038', accent: '#4E7180', motif: 'lines' },
  orbit: { from: '#36544E', to: '#172B28', ink: '#F2E8D2', accent: '#DDA35C', motif: 'orbit' },
};

export function resolveCoverTheme(coverTheme?: string): BookCoverTheme {
  return (coverTheme ? COVER_THEMES[coverTheme] : undefined) ?? COVER_THEMES.orbit;
}

export const CoverOverlay = {
  spine: '#FFFFFF2E',
  sheen: '#FFFFFF0D',
} as const;

export const ShelfMetrics = {
  cardTitleSize: 14,
  cardTitleLeading: 19,
  spineOffset: 7,
  coverTitleSize: 15,
  coverTitleLeading: 19,
  coverTitleTracking: -0.1,
  coverAuthorSize: 9,
  coverAuthorLeading: 12,
  coverAuthorTracking: 0.3,
  avatarSize: 44,
  addButtonHeight: 36,
  emptyIcon: 26,
  importIcon: 22,
  formatTagHeight: 15,
  formatTagPadding: 6,
  formatTagTracking: 0.7,
  noteHeight: 96,
  noteLeading: 17,
  importRowMinHeight: 74,
} as const;

export function getBookStatus(progress: number): 'finished' | 'reading' | 'unread' {
  if (progress >= 1) return 'finished';
  if (progress <= 0) return 'unread';
  return 'reading';
}

export function getStatusLabel(progress: number): string {
  const status = getBookStatus(progress);
  if (status === 'finished') return 'Finished';
  if (status === 'unread') return 'Unread';
  return 'Reading';
}

export function openReader(bookId: string) {
  router.push({ pathname: '/reader/[id]', params: { id: bookId } });
}

export function formatLongDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

export function greet(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function formatCountLabel(count: number, singular: string, plural?: string): string {
  const noun = count === 1 ? singular : (plural ?? `${singular}s`);
  return `${count} ${noun}`;
}
