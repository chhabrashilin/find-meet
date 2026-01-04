
import React from 'react';
import { View, Text, TextInput, StyleSheet, Switch } from 'react-native';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';
import { useTheme } from '../context/ThemeContext';

export interface FieldProps {
    fieldKey: string;
    config: any;
    value: any;
    onChange: (key: string, value: any) => void;
}

export const TextRenderer: React.FC<FieldProps> = ({ fieldKey, config, value, onChange }) => {
    const theme = useTheme();
    return (
        <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: theme.colors.text }]}>{config.label || fieldKey}</Text>
            <TextInput
                style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.secondary }]}
                value={value}
                onChangeText={(text) => onChange(fieldKey, text)}
                placeholder={config.placeholder}
                placeholderTextColor="#999"
            />
        </View>
    );
};

export const SelectRenderer: React.FC<FieldProps> = ({ fieldKey, config, value, onChange }) => {
    const theme = useTheme();
    return (
        <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: theme.colors.text }]}>{config.label || fieldKey}</Text>
            <View style={[styles.pickerContainer, { borderColor: theme.colors.secondary }]}>
                <Picker
                    selectedValue={value}
                    onValueChange={(itemValue) => onChange(fieldKey, itemValue)}
                    style={{ color: theme.colors.text }}
                    dropdownIconColor={theme.colors.text}
                >
                    {config.options?.map((opt: string) => (
                        <Picker.Item key={opt} label={opt} value={opt} />
                    ))}
                </Picker>
            </View>
        </View>
    );
};

export const SliderRenderer: React.FC<FieldProps> = ({ fieldKey, config, value, onChange }) => {
    const theme = useTheme();
    return (
        <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
                {config.label || fieldKey}: {value?.toFixed(1)}
            </Text>
            <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={config.min || 0}
                maximumValue={config.max || 10}
                step={config.step || 1}
                value={value || config.min || 0}
                onValueChange={(val) => onChange(fieldKey, val)}
                minimumTrackTintColor={theme.colors.primary}
                maximumTrackTintColor="#000000"
                thumbTintColor={theme.colors.primary}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    fieldContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
    pickerContainer: {
        borderWidth: 1,
        borderRadius: 8,
        overflow: 'hidden',
    },
});
