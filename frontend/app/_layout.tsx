
import { Stack } from 'expo-router';
import { VerticalProvider } from '../src/context/VerticalContext';
import { ThemeProvider } from '../src/context/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <VerticalProvider>
                <ThemeProvider>
                    <Stack screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="index" options={{ title: 'Switch Vertical' }} />
                    </Stack>
                </ThemeProvider>
            </VerticalProvider>
        </SafeAreaProvider>
    );
}
