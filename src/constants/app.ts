export const Screens = [
  {
    key: 'Shelf',
    route: 'index',
    title: 'Shelf',
    tabBarIcon: {
      sf: { default: 'books.vertical', selected: 'books.vertical.fill' },
    },
  },
  {
    key: 'Rhythm',
    route: 'rhythm',
    title: 'Rhythm',
    tabBarIcon: {
      sf: { default: 'flame', selected: 'flame.fill' },
    },
  },
  {
    key: 'Guardians',
    route: 'guardians',
    title: 'Guardians',
    tabBarIcon: {
      sf: { default: 'pawprint', selected: 'pawprint.fill' },
    },
  },
] as const;
