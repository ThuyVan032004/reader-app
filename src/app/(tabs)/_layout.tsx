import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { AppLayout } from '@/components';
import { Screens } from '@/constants';
import { useTheme } from '@/hooks';

export default function TabsLayout() {
  const colors = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.inkMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
      screenLayout={({ children }) => <AppLayout>{children}</AppLayout>}
    >
      {Screens.map((screen) => (
        <Tabs.Screen
          key={screen.key}
          name={screen.route}
          options={{
            title: screen.title,
            tabBarIcon: ({ focused, color, size }) => (
              <SymbolView
                name={focused ? screen.tabBarIcon.sf.selected : screen.tabBarIcon.sf.default}
                tintColor={color}
                size={size}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
