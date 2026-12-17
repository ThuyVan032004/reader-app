export type AppThemePreference = 'system' | 'light' | 'dark';

export interface User {
  id: string;
  username: string;
  createdAt: number;
  dailyGoalMinutes: number;
  weeklyGoalDays: number;
  timezone: string;
  readerFontSize: number;
  readerLineHeight: number;
  readerFont: string;
  readerTheme: string;
  appTheme: AppThemePreference;
}
