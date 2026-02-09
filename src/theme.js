import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#1A237E', // Deep Royal Blue
        onPrimary: '#FFFFFF',
        primaryContainer: '#C5CAE9',
        onPrimaryContainer: '#1A237E',
        secondary: '#FFD700', // Gold
        onSecondary: '#000000',
        secondaryContainer: '#FFECB3',
        onSecondaryContainer: '#FFD700',
        tertiary: '#004D40', // Teal for accents/success
        background: '#F5F5F7', // Light Grey/Off-white for premium feel
        surface: '#FFFFFF',
        surfaceVariant: '#FFFFFF',
        error: '#B71C1C',
        text: '#212121',
        onSurface: '#212121',
        outline: '#79747E',
        elevation: {
            level1: '0px 1px 3px rgba(0,0,0,0.12)',
            level2: '0px 2px 6px rgba(0,0,0,0.14)',
        }
    },
    roundness: 16, // Modern, slightly more rounded corners
    animation: {
        scale: 1.0,
    },
};
