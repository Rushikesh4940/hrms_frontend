import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Surface, Button, useTheme } from 'react-native-paper';

const DashboardScreen = ({ navigation }) => {
    const theme = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>Dashboard</Text>
                <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>Welcome back, Admin</Text>
            </View>

            <View style={styles.statsContainer}>
                <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
                    <Text variant="titleMedium">Total Employees</Text>
                    <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>124</Text>
                </Surface>
                <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
                    <Text variant="titleMedium">On Leave</Text>
                    <Text variant="displaySmall" style={{ color: theme.colors.error, fontWeight: 'bold' }}>8</Text>
                </Surface>
            </View>

            <View style={styles.statsContainer}>
                <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
                    <Text variant="titleMedium">New Hires</Text>
                    <Text variant="displaySmall" style={{ color: theme.colors.tertiary, fontWeight: 'bold' }}>3</Text>
                </Surface>
                <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
                    <Text variant="titleMedium">Pending Tasks</Text>
                    <Text variant="displaySmall" style={{ color: theme.colors.secondary, fontWeight: 'bold' }}>12</Text>
                </Surface>
            </View>

            <Button
                mode="outlined"
                onPress={() => navigation.navigate('Login')}
                style={styles.logoutButton}
            >
                Logout
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        marginTop: 40,
        marginBottom: 24,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    card: {
        width: '48%',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutButton: {
        marginTop: 'auto',
        marginBottom: 20,
    }
});

export default DashboardScreen;
