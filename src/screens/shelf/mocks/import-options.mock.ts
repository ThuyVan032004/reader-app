import type { ImportOptionItemProps } from '../containers';

export const importOptions: ImportOptionItemProps[] = [
  {
    icon: 'folder',
    title: 'From this device',
    body: 'Files, Downloads, or cloud storage on your phone.',
    disabled: false,
    onPress: () => undefined,
  },
  {
    icon: 'drive',
    title: 'Google Drive',
    body: 'Browse books saved in Drive.',
    badge: 'Soon',
    disabled: true,
    onPress: () => undefined,
  },
];
