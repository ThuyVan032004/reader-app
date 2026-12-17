export type BookFormat = 'epub' | 'pdf';

export interface Book {
  id: string;
  title: string;
  author: string;
  format: BookFormat;
  pages?: number;
  coverTheme?: string;
  coverPath?: string;
  progress: number;
}
