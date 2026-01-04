
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface CardRendererProps {
    attributes: Record<string, any>;
    schema: Record<string, any>;
}

export const CardRenderer: React.FC<CardRendererProps> = ({ attributes, schema }) => {
    const theme = useTheme();

    return (
        <View style={styles.container}>
            {Object.entries(schema).map(([key, config]) => {
                const value = attributes[key];
                if (value === undefined || value === null) return null;

                return (
                    <View key={key} style={styles.row}>
                        <Text style={[styles.label, { color: theme.colors.secondary }]}>
                            {config.label || key}
                        </Text>
                        <Text style={[styles.value, { color: theme.colors.text }]}>
                            {Array.isArray(value) ? value.join(', ') : value.toString()}
                        </Text>
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    row: {
        marginBottom: 8,
    },
    label: {
        fontSize: 12,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    value: {
        fontSize: 16,
        fontWeight: '500',
    },
});
