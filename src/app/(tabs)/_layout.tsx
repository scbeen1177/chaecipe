import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#38664d', headerTitleStyle: { fontWeight: '600' } }}>
      <Tabs.Screen name="index" options={{ title: '오늘의 추천' }} />
      <Tabs.Screen name="recipes" options={{ title: '레시피' }} />
      <Tabs.Screen name="history" options={{ title: '요리 기록' }} />
      <Tabs.Screen name="settings" options={{ title: '설정' }} />
    </Tabs>
  );
}
