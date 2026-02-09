import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Surface, Avatar, Button, useTheme, Divider, IconButton } from 'react-native-paper';

const EmployeeDetailScreen = ({ route, navigation }) => {
    const theme = useTheme();
    const { employee } = route.params;

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
                <Avatar.Text
                    size={100}
                    label={employee.name.substring(0, 2).toUpperCase()}
                    style={{ backgroundColor: theme.colors.surface, marginBottom: 16 }}
                    color={theme.colors.primary}
                />
                <Text variant="headlineSmall" style={{ color: theme.colors.onPrimary, fontWeight: 'bold' }}>{employee.name}</Text>
                <Text variant="bodyLarge" style={{ color: theme.colors.primaryContainer }}>{employee.role}</Text>
            </View>

            <Surface style={[styles.actionCard, { backgroundColor: theme.colors.surface }]} elevation={4}>
                <View style={styles.actionRow}>
                    <ActionButton icon="phone" label="Call" theme={theme} />
                    <ActionButton icon="email" label="Email" theme={theme} />
                    <ActionButton icon="message" label="Message" theme={theme} />
                </View>
            </Surface>

            <View style={styles.content}>
                <Surface style={[styles.infoCard, { backgroundColor: theme.colors.surface }]} elevation={1}>
                    <Text variant="titleMedium" style={{ color: theme.colors.primary, marginBottom: 16, fontWeight: 'bold' }}>Employee Details</Text>

                    <InfoRow label="Department" value={employee.dept} />
                    <Divider />
                    <InfoRow label="Employee ID" value={`HRO-${employee.id.padStart(3, '0')}`} />
                    <Divider />
                    <InfoRow label="Email" value={`${employee.name.split(' ')[0].toLowerCase()}@hro.com`} />
                    <Divider />
                    <InfoRow label="Location" value="New York Office" />
                </Surface>
            </View>
        </ScrollView>
    );
};

const ActionButton = ({ icon, label, theme }) => (
    <View style={styles.actionBtn}>
        <IconButton
            icon={icon}
            mode="contained"
            containerColor={theme.colors.secondaryContainer}
            iconColor={theme.colors.onSecondaryContainer}
            size={30}
            onPress={() => console.log(`${label} Pressed`)}
        />
        <Text variant="labelMedium" style={{ marginTop: 4 }}>{label}</Text>
    </View>
);

const InfoRow = ({ label, value }) => (
    <View style={styles.infoRow}>
        <Text variant="bodyMedium" style={{ color: '#757575', width: 100 }}>{label}</Text>
        <Text variant="bodyLarge" style={{ flex: 1, fontWeight: '500' }}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingTop: 40,
        paddingBottom: 60,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    actionCard: {
        marginHorizontal: 20,
        marginTop: -30,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    actionBtn: {
        alignItems: 'center',
    },
    content: {
        paddingHorizontal: 20,
    },
    infoCard: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    }
});

export default EmployeeDetailScreen;
