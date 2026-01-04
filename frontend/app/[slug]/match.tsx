
import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useVertical } from '../../src/context/VerticalContext';
import { useTheme } from '../../src/context/ThemeContext';
import { CardStack } from '../../src/components/CardStack';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MatchScreen() {
    const { slug } = useLocalSearchParams();
    const { currentVertical } = useVertical();
    const theme = useTheme();

    // Mock candidates since Backend matching isn't ready
    const candidates = [
        {
            id: '1',
            attributes: {
                role: 'Founder',
                stage: 'Revenue',
                bio: 'Building the next big thing in AI.',
                ntrp: 4.5,
                hand: 'Right',
                availability: ['Weekends']
            }
        },
        {
            id: '2',
            attributes: {
                role: 'Investor',
                stage: 'Idea',
                bio: 'Looking for seed stage opportunities.',
                ntrp: 3.0,
                hand: 'Left',
                availability: ['Weekdays']
            }
        },
        {
            id: '3',
            attributes: {
                role: 'CTO',
                stage: 'MVP',
                bio: 'Love React Native and Rust.',
                ntrp: 5.0,
                hand: 'Right',
                availability: ['Weekdays', 'Weekends']
            }
        }
    ];

    const handleSwipeLeft = (card: any) => {
        console.log('Swiped LEFT on', card.id);
    };

    const handleSwipeRight = (card: any) => {
        console.log('Swiped RIGHT on', card.id);
    };

    if (!currentVertical) return <View><Text>Loading...</Text></View>;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Stack.Screen options={{ title: theme.terminology.match, headerStyle: { backgroundColor: theme.colors.primary }, headerTintColor: 'white' }} />
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.primary }]}>Find your {theme.terminology.match}</Text>
            </View>
            <View style={styles.deckContainer}>
                <CardStack
                    candidates={candidates}
                    schema={currentVertical.schema}
                    onSwipeLeft={handleSwipeLeft}
                    onSwipeRight={handleSwipeRight}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    deckContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
