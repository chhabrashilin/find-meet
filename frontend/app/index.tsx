
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useVertical } from '../src/context/VerticalContext';
import { useTheme } from '../src/context/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function VerticalSwitcher() {
    const { availableVerticals, switchVertical, currentVertical, isLoading } = useVertical();
    const theme = useTheme();
    const router = useRouter();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.text }]}>OmniMatch</Text>
                <Text style={[styles.subtitle, { color: theme.colors.secondary }]}>
                    Current Vertical: {currentVertical?.name || 'None'}
                </Text>
            </View>

            {isLoading ? (
                <ActivityIndicator size="large" color={theme.colors.primary} />
            ) : (
                <FlatList
                    data={availableVerticals}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.list}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.card,
                                { backgroundColor: theme.colors.background, borderColor: theme.colors.primary }
                            ]}
                            onPress={async () => {
                                await switchVertical(item.slug);
                                router.push(`/${item.slug}/profile`);
                            }}
                        >
                            <Text style={[styles.verticalName, { color: theme.colors.text }]}>{item.name}</Text>
                            <Text style={[styles.verticalSlug, { color: theme.colors.secondary }]}>@{item.slug}</Text>
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={
                        <Text style={{ color: theme.colors.text, textAlign: 'center' }}>
                            No verticals found. Is the backend running?
                        </Text>
                    }
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        marginBottom: 30,
        marginTop: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        marginTop: 5,
    },
    list: {
        gap: 15,
    },
    card: {
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    verticalName: {
        fontSize: 20,
        fontWeight: '600',
    },
    verticalSlug: {
        fontSize: 14,
        marginTop: 4,
    },
});
