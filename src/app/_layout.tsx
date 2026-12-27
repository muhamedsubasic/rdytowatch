import { DarkTheme, DefaultTheme, Link, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme, View } from 'react-native';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();
  const baseTheme = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: theme.primary,
      background: theme.background,
      card: theme.background,
      text: theme.text,
      border: theme.border,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style="auto" />
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.background },
            headerTintColor: theme.text,
            headerShadowVisible: false,
            headerBackButtonDisplayMode: 'minimal',
            contentStyle: { backgroundColor: theme.background },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'My Watchlist',
              headerRight: () => (
                <Link href="/about" style={{ color: theme.primary, fontSize: FontSize.body }}>
                  About
                </Link>
              ),
            }}
          />
          <Stack.Screen name="about" options={{ title: 'About RdyToWatch' }} />
        </Stack>
      </View>
    </ThemeProvider>
  );
}