import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerTintColor: '#42352D', headerBackTitle: '홈' }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="recipes" options={{ title: '보관함' }} />
      <Stack.Screen name="history" options={{ title: '요리 기록' }} />
      <Stack.Screen name="settings" options={{ title: '설정' }} />
    </Stack>
  );
}
