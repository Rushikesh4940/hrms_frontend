import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Surface, Button, List, IconButton, useTheme, DataTable } from 'react-native-paper';

const AdminDashboardScreen = ({ navigation }) => {
    const theme = useTheme();

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.tertiary }}>Admin Overview</Text>
                <Text variant="bodyLarge">Welcome, Administrator</Text>
            </View>

            <View style={styles.statsRow}>
                <StatsCard title="Total Staff" value="124" icon="account-group" color={theme.colors.primary} />
                <StatsCard title="On Leave" value="8" icon="calendar-account" color={theme.colors.error} />
                <StatsCard title="Present" value="116" icon="check-circle" color={theme.colors.secondary} />
            </View>

            <Surface style={[styles.section, { backgroundColor: theme.colors.surface }]} elevation={2}>
                <Text variant="titleLarge" style={styles.sectionTitle}>User Management</Text>
                <DataTable>
                    <DataTable.Header>
                        <DataTable.Title>Name</DataTable.Title>
                        <DataTable.Title>Code</DataTable.Title>
                        <DataTable.Title numeric>Role</DataTable.Title>
                    </DataTable.Header>

                    <DataTable.Row>
                        <DataTable.Cell>John Doe</DataTable.Cell>
                        <DataTable.Cell>MGR-002</DataTable.Cell>
                        <DataTable.Cell numeric><Text style={{ color: '#FF9800', fontWeight: 'bold' }}>Manager</Text></DataTable.Cell>
                    </DataTable.Row>

                    <DataTable.Row>
                        <DataTable.Cell>Jane Smith</DataTable.Cell>
                        <DataTable.Cell>EMP-045</DataTable.Cell>
                        <DataTable.Cell numeric>Employee</DataTable.Cell>
                    </DataTable.Row>

                    <DataTable.Row>
                        <DataTable.Cell>Mike Ross</DataTable.Cell>
                        <DataTable.Cell>MGR-005</DataTable.Cell>
                        <DataTable.Cell numeric><Text style={{ color: '#FF9800', fontWeight: 'bold' }}>Manager</Text></DataTable.Cell>
                    </DataTable.Row>
                </DataTable>
                <Button mode="text" style={{ marginTop: 8 }}>View All Users</Button>
            </Surface>
        </ScrollView>
    );
};

const StatsCard = ({ title, value, icon, color }) => (
    <Surface style={[styles.card, { backgroundColor: 'white' }]} elevation={2}>
        <IconButton icon={icon} iconColor={color} size={30} />
        <View>
            <Text variant="bodyMedium" style={{ color: '#757575' }}>{title}</Text>
            <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: color }}>{value}</Text>
        </View>
    </Surface>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        marginBottom: 24,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    card: {
        width: '32%',
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    section: {
        padding: 16,
        borderRadius: 16,
        marginBottom: 20,
    },
    sectionTitle: {
        marginBottom: 16,
        fontWeight: 'bold',
        color: '#424242',
    }
});

export default AdminDashboardScreen;
