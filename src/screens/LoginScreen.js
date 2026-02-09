import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, Surface, useTheme } from 'react-native-paper';

const LoginScreen = ({ navigation }) => {
    const theme = useTheme();
    const [empCode, setEmpCode] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        const code = empCode.toUpperCase().trim();
        console.log('Login attempt:', code);

        // Mock Inactive User Block
        if (code === 'MGR-005') { // Mocking the inactive user from our mock data
            Alert.alert("Access Denied", "Your account is inactive. Contact HR.");
            return;
        }

        if (code.startsWith('HR')) {
            navigation.replace('Admin');
        } else if (code.startsWith('MGR')) {
            navigation.replace('Manager');
        } else {
            // Default to Employee/Main for EMP or others
            navigation.replace('Main');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container, { backgroundColor: theme.colors.background }]}
        >
            <Surface style={[styles.surface, { backgroundColor: theme.colors.surface }]} elevation={4}>
                <View style={styles.header}>
                    <Text variant="displaySmall" style={[styles.title, { color: theme.colors.primary }]}>HROne</Text>
                    <Text variant="bodyLarge" style={styles.subtitle}>Simplify HR Management</Text>
                </View>

                <View style={styles.form}>
                    <TextInput
                        label="Employee Code"
                        value={empCode}
                        onChangeText={setEmpCode}
                        mode="outlined"
                        placeholder="e.g. EMP-001, MGR-002, HR-admin"
                        autoCapitalize="characters"
                        style={styles.input}
                        theme={{ roundness: 12 }}
                    />
                    <TextInput
                        label="Password"
                        value={password}
                        onChangeText={setPassword}
                        mode="outlined"
                        secureTextEntry
                        style={styles.input}
                        theme={{ roundness: 12 }}
                    />
                    <Button
                        mode="contained"
                        onPress={handleLogin}
                        style={styles.button}
                        contentStyle={styles.buttonContent}
                        labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                    >
                        Login
                    </Button>

                    <View style={styles.footerLinks}>
                        <TouchableOpacity onPress={() => { }}>
                            <Text style={{ color: theme.colors.secondary, fontWeight: '600' }}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>


                </View>
            </Surface>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    surface: {
        padding: 24,
        borderRadius: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontWeight: '900',
        letterSpacing: 1,
    },
    subtitle: {
        marginTop: 8,
        color: '#757575',
    },
    form: {
        width: '100%',
    },
    input: {
        marginBottom: 16,
        backgroundColor: 'transparent',
    },
    button: {
        marginTop: 16,
        borderRadius: 12,
        elevation: 2,
    },
    buttonContent: {
        paddingVertical: 8,
    },
    footerLinks: {
        alignItems: 'center',
        marginTop: 16,
    },

});

export default LoginScreen;
