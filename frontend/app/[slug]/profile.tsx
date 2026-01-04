
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useVertical } from '../../src/context/VerticalContext';
import { useTheme } from '../../src/context/ThemeContext';
import { FormBuilder } from '../../src/components/FormBuilder';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function ProfileScreen() {
    const { slug } = useLocalSearchParams();
    const { currentVertical, switchVertical } = useVertical();
    const theme = useTheme();
    const router = useRouter();

    useEffect(() => {
        if (slug && (!currentVertical || currentVertical.slug !== slug)) {
            switchVertical(slug as string);
        }
    }, [slug]);

    if (!currentVertical) {
        return (
            <View style={styles.center}>
                <Text>Loading Vertical...</Text>
            </View>
        );
    }

    const handleSave = (values: any) => {
        console.log('Saved Profile:', values);
        alert('Profile Saved! (Check console)');
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Stack.Screen options={{
                title: `Edit ${currentVertical.name} Profile`,
                headerStyle: { backgroundColor: theme.colors.primary },
                headerTintColor: '#fff',
            }} />
            <StatusBar style="light" backgroundColor={theme.colors.primary} />

            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Text style={[styles.heading, { color: theme.colors.primary }]}>
                        {theme.terminology.match} Profile
                    </Text>
                    <Text style={{ color: theme.colors.secondary, marginBottom: 20 }}>
                        Customize your identity for {currentVertical.name}.
                    </Text>
                </View>

                <FormBuilder
                    schema={currentVertical.schema}
                    onSubmit={handleSave}
                />

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.colors.primary }]}
                    onPress={() => handleSave({})} // In real app, FormBuilder would expose ref/state
                >
                    <Text style={styles.buttonText}>Save Profile</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scroll: {
        padding: 20,
    },
    header: {
        marginBottom: 20,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    button: {
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
