import { Tabs } from 'expo-router';
import { AppLayout, AppTabBar } from '@/components';
import { Screens } from '@/constants';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={({ state, descriptors, navigateToTab }) => (
        <AppTabBar
          items={state.routes.map((route, index) => ({
            key: route.key,
            label: descriptors[route.key].options.title ?? route.name,
            icon: Screens[index].icon,
            selected: state.index === index,
            onPress: () => navigateToTab(route.key),
          }))}
        />
      )}
      screenLayout={({ children }) => <AppLayout>{children}</AppLayout>}
    >
      {Screens.map((screen) => (
        <Tabs.Screen
          key={screen.key}
          name={screen.route}
          options={{
            title: screen.title,
          }}
        />
      ))}
    </Tabs>
  );
}
