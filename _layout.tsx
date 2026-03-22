import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#111827' },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: '#030712' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Movie Randomizer' }} />
      <Stack.Screen name="movie/[id]" options={{ title: 'Movie Pick' }} />
    </Stack>
  );
}
