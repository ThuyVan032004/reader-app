import { useLocalSearchParams } from 'expo-router';

import { ReaderScreen } from '@/screens';

export default function ReaderRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const bookId = typeof id === 'string' ? id : '';
  return <ReaderScreen key={bookId} bookId={bookId} />;
}
