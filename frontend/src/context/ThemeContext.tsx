import React, { createContext, useContext, useMemo } from 'react';
import { useVertical } from './VerticalContext';

interface Theme {
    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
    };
    terminology: {
        match: string;
        connect: string;
    };
}

const defaultTheme: Theme = {
    colors: {
        primary: '#007AFF',
        secondary: '#5856D6',
        background: '#FFFFFF',
        text: '#000000',
    },
    terminology: {
        match: 'Match',
        connect: 'Connect',
    },
};

const ThemeContext = createContext<Theme>(defaultTheme);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentVertical } = useVertical();

    const theme = useMemo(() => {
        if (!currentVertical?.config) return defaultTheme;

        const { config } = currentVertical;
        return {
            colors: {
                ...defaultTheme.colors,
                primary: config.primaryColor || defaultTheme.colors.primary,
                secondary: config.secondaryColor || defaultTheme.colors.secondary,
            },
            terminology: {
                ...defaultTheme.terminology,
                ...config.terminology,
            },
        };
    }, [currentVertical]);

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
