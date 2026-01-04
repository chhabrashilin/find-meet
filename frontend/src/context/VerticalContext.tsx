import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// Define types for our vertical configuration
export interface Vertical {
    id: string;
    slug: string;
    name: string;
    config: {
        primaryColor?: string;
        secondaryColor?: string;
        terminology?: Record<string, string>;
        [key: string]: any;
    };
    schema: any;
}

interface VerticalContextType {
    currentVertical: Vertical | null;
    availableVerticals: Vertical[];
    isLoading: boolean;
    switchVertical: (slug: string) => Promise<void>;
}

const VerticalContext = createContext<VerticalContextType | undefined>(undefined);

export const VerticalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentVertical, setCurrentVertical] = useState<Vertical | null>(null);
    const [availableVerticals, setAvailableVerticals] = useState<Vertical[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // TODO: Replace with actual backend URL from env
    const API_URL = 'http://localhost:3000';

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = async () => {
        try {
            // 1. Fetch all verticals
            const response = await axios.get(`${API_URL}/verticals`);
            setAvailableVerticals(response.data);

            // 2. Check for persisted vertical choice
            const savedSlug = await AsyncStorage.getItem('active_vertical_slug');
            if (savedSlug) {
                const found = response.data.find((v: Vertical) => v.slug === savedSlug);
                if (found) {
                    setCurrentVertical(found);
                }
            }
        } catch (error) {
            console.error('Failed to load verticals:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const switchVertical = async (slug: string) => {
        setIsLoading(true);
        try {
            const v = availableVerticals.find(v => v.slug === slug);
            if (v) {
                setCurrentVertical(v);
                await AsyncStorage.setItem('active_vertical_slug', slug);
            } else {
                // Fetch specific if not in list (unlikely but good fallback)
                const response = await axios.get(`${API_URL}/verticals/${slug}`);
                setCurrentVertical(response.data);
                await AsyncStorage.setItem('active_vertical_slug', slug);
            }
        } catch (error) {
            console.error(`Failed to switch to vertical ${slug}:`, error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <VerticalContext.Provider value={{ currentVertical, availableVerticals, isLoading, switchVertical }}>
            {children}
        </VerticalContext.Provider>
    );
};

export const useVertical = () => {
    const context = useContext(VerticalContext);
    if (context === undefined) {
        throw new Error('useVertical must be used within a VerticalProvider');
    }
    return context;
};
