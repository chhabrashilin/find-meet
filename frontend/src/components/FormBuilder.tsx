
import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextRenderer, SelectRenderer, SliderRenderer } from './FieldRenderers';

interface FormBuilderProps {
    schema: Record<string, any>;
    initialValues?: Record<string, any>;
    onSubmit?: (values: Record<string, any>) => void;
}

export const FormBuilder: React.FC<FormBuilderProps> = ({ schema, initialValues = {}, onSubmit }) => {
    const [values, setValues] = useState<Record<string, any>>(initialValues);

    const handleChange = (key: string, value: any) => {
        setValues(prev => ({ ...prev, [key]: value }));
    };

    // Provide parent access to values if needed via ref or callback, 
    // currently just local state for demonstration.
    // In a real app, you might hoist state up.

    return (
        <View style={styles.container}>
            {Object.entries(schema).map(([key, config]) => {
                const commonProps = {
                    key,
                    fieldKey: key,
                    config,
                    value: values[key],
                    onChange: handleChange,
                };

                switch (config.type) {
                    case 'text':
                    case 'textarea': // Reuse text for now
                        return <TextRenderer {...commonProps} />;
                    case 'select':
                        return <SelectRenderer {...commonProps} />;
                    case 'slider':
                        return <SliderRenderer {...commonProps} />;
                    default:
                        return null;
                }
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
});
