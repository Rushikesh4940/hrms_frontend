import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Surface, Button, TextInput, Switch, SegmentedButtons, Checkbox, useTheme } from 'react-native-paper';

const AdminAddEditUserScreen = ({ navigation, route }) => {
    const theme = useTheme();
    const isEdit = route.params?.user ? true : false;
    const userToEdit = route.params?.user || {};

    const [name, setName] = useState(userToEdit.name || '');
    const [code, setCode] = useState(userToEdit.code || '');
    const [role, setRole] = useState(userToEdit.role || 'employee');
    const [isActive, setIsActive] = useState(userToEdit.isActive !== undefined ? userToEdit.isActive : true);

    // Work Schedule
    const [scheduleType, setScheduleType] = useState('mon-fri');

    const handleSave = () => {
        if (!name || !code) {
            Alert.alert('Error', 'Name and Code are required');
            return;
        }
        // Save logic to be implemented (Mock)
        Alert.alert('Success', `User ${isEdit ? 'Updated' : 'Created'} Successfully!`);
        navigation.goBack();
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
                <Text variant="titleLarge" style={{ marginBottom: 20, color: theme.colors.primary, fontWeight: 'bold' }}>
                    {isEdit ? 'Edit Employee' : 'Add New Employee'}
                </Text>

                <TextInput
                    label="Full Name"
                    value={name}
                    onChangeText={setName}
                    mode="outlined"
                    style={styles.input}
                    left={<TextInput.Icon icon="account" />}
                />

                <TextInput
                    label="Employee Code"
                    value={code}
                    onChangeText={setCode}
                    mode="outlined"
                    style={styles.input}
                    left={<TextInput.Icon icon="identifier" />}
                    disabled={isEdit} // Code usually shouldn't change
                />

                <Text variant="bodyMedium" style={styles.label}>Role</Text>
                <SegmentedButtons
                    value={role}
                    onValueChange={setRole}
                    buttons={[
                        { value: 'employee', label: 'Employee' },
                        { value: 'manager', label: 'Manager' },
                        { value: 'hr', label: 'HR Admin' },
                    ]}
                    style={styles.input}
                />

                <View style={styles.switchRow}>
                    <Text variant="bodyLarge">Active User</Text>
                    <Switch value={isActive} onValueChange={setIsActive} color={theme.colors.primary} />
                </View>
                <Text variant="bodySmall" style={{ color: theme.colors.outline, marginBottom: 20, marginTop: -10 }}>
                    Inactive users cannot login to the portal.
                </Text>

                <Text variant="bodyMedium" style={styles.label}>Work Schedule</Text>
                <SegmentedButtons
                    value={scheduleType}
                    onValueChange={setScheduleType}
                    buttons={[
                        { value: 'mon-fri', label: 'Mon - Fri' },
                        { value: 'mon-sat', label: 'Mon - Sat' },
                    ]}
                    style={styles.input}
                />

                <Button
                    mode="contained"
                    onPress={handleSave}
                    style={styles.saveBtn}
                    contentStyle={{ paddingVertical: 8 }}
                >
                    {isEdit ? 'Update User' : 'Create User'}
                </Button>
            </Surface>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    card: { padding: 20, borderRadius: 16 },
    input: { marginBottom: 16 },
    label: { marginBottom: 8, fontWeight: '500' },
    switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    saveBtn: { marginTop: 10, borderRadius: 12 }
});

export default AdminAddEditUserScreen;
