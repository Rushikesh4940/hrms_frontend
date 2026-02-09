import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Surface, Button, TextInput, Avatar, useTheme, Divider } from 'react-native-paper';

const ProfileScreen = () => {
    const theme = useTheme();
    const [isEditing, setIsEditing] = useState(false);

    // Mock Data
    const [userData, setUserData] = useState({
        name: 'Rushikesh',
        role: 'Senior Developer',
        email: 'rushikesh@hro.com',
        phone: '+91 98765 43210',
        empId: 'HRO-007',
        department: 'Engineering'
    });

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Surface style={[styles.headerSurface, { backgroundColor: theme.colors.primary }]} elevation={4}>
                <View style={styles.profileHeader}>
                    <Avatar.Text
                        size={80}
                        label={userData.name.substring(0, 2).toUpperCase()}
                        style={{ backgroundColor: theme.colors.secondary }}
                        color={theme.colors.onSecondary}
                    />
                    <Text variant="headlineSmall" style={[styles.name, { color: theme.colors.onPrimary }]}>{userData.name}</Text>
                    <Text variant="bodyLarge" style={{ color: theme.colors.primaryContainer }}>{userData.role}</Text>
                </View>
            </Surface>

            <View style={styles.content}>
                <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={1}>
                    <View style={styles.cardHeader}>
                        <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>Personal Information</Text>
                        <Button
                            mode="text"
                            onPress={() => setIsEditing(!isEditing)}
                            textColor={theme.colors.secondary}
                        >
                            {isEditing ? 'Save' : 'Edit'}
                        </Button>
                    </View>
                    <Divider style={{ marginBottom: 16 }} />

                    <InfoField label="Employee ID" value={userData.empId} editable={false} theme={theme} />
                    <InfoField label="Department" value={userData.department} editable={isEditing} theme={theme} />
                    <InfoField label="Email" value={userData.email} editable={isEditing} theme={theme} />
                    <InfoField label="Phone" value={userData.phone} editable={isEditing} theme={theme} />
                </Surface>

                <Surface style={[styles.card, { backgroundColor: theme.colors.surface, marginTop: 16 }]} elevation={1}>
                    <Text variant="titleMedium" style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: 12 }}>Settings</Text>
                    <Button mode="outlined" style={styles.settingBtn} icon="lock-reset">Change Password</Button>
                    <Button mode="outlined" style={styles.settingBtn} icon="bell-outline">Notification Preferences</Button>
                </Surface>
            </View>
        </ScrollView>
    );
};

const InfoField = ({ label, value, editable, theme }) => (
    <View style={styles.fieldContainer}>
        <Text variant="labelMedium" style={{ color: theme.colors.outline }}>{label}</Text>
        {editable ? (
            <TextInput
                value={value}
                mode="flat"
                dense
                style={{ backgroundColor: 'transparent', paddingHorizontal: 0 }}
                underlineColor={theme.colors.secondary}
            />
        ) : (
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurface, marginTop: 4 }}>{value}</Text>
        )}
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerSurface: {
        paddingTop: 60,
        paddingBottom: 30,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        alignItems: 'center',
    },
    profileHeader: {
        alignItems: 'center',
    },
    name: {
        fontWeight: 'bold',
        marginTop: 12,
    },
    content: {
        padding: 20,
        marginTop: -20,
    },
    card: {
        padding: 20,
        borderRadius: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    fieldContainer: {
        marginBottom: 16,
    },
    settingBtn: {
        marginBottom: 10,
        borderColor: '#e0e0e0',
    }
});

export default ProfileScreen;
