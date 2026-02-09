import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Image, StyleSheet } from 'react-native';
import { Text, Avatar, useTheme, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import EmployeeListScreen from '../screens/EmployeeListScreen';
import EmployeeDetailScreen from '../screens/EmployeeDetailScreen';
import LeaveScreen from '../screens/LeaveScreen';
import PayrollScreen from '../screens/PayrollScreen';
import CustomerEntryScreen from '../screens/CustomerEntryScreen';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const EmployeeStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="EmployeeList" component={EmployeeListScreen} />
        <Stack.Screen name="EmployeeDetails" component={EmployeeDetailScreen} />
    </Stack.Navigator>
);

const CustomDrawerContent = (props) => {
    const theme = useTheme();

    return (
        <DrawerContentScrollView {...props} style={{ backgroundColor: theme.colors.background }}>
            <View style={[styles.drawerHeader, { backgroundColor: theme.colors.primary }]}>
                <Avatar.Text
                    size={60}
                    label="AD"
                    style={{ backgroundColor: theme.colors.secondary, marginBottom: 10 }}
                    color={theme.colors.onSecondary}
                />
                <Text variant="titleMedium" style={{ color: theme.colors.onPrimary, fontWeight: 'bold' }}>HROne User</Text>
                <Text variant="bodySmall" style={{ color: theme.colors.primaryContainer }}>Admin Access</Text>
            </View>

            <View style={styles.drawerItems}>
                <DrawerItemList {...props} />
                <Divider style={{ marginVertical: 10 }} />
                <DrawerItem
                    label="Logout"
                    onPress={() => props.navigation.navigate('Login')}
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons name="logout" color={theme.colors.error} size={size} />
                    )}
                    labelStyle={{ color: theme.colors.error }}
                />
            </View>
        </DrawerContentScrollView>
    );
};

const MainNavigator = () => {
    const theme = useTheme();

    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: true,
                headerStyle: { backgroundColor: theme.colors.primary },
                headerTintColor: theme.colors.onPrimary,
                drawerActiveBackgroundColor: theme.colors.secondaryContainer,
                drawerActiveTintColor: theme.colors.onSecondaryContainer,
                drawerLabelStyle: { fontWeight: 'bold' },
            }}
        >
            <Drawer.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="view-dashboard" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Attendance"
                component={AttendanceScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="face-recognition" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Directory"
                component={EmployeeStack}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="account-group" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Leaves"
                component={LeaveScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="calendar-clock" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Employee Payroll"
                component={PayrollScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="cash-multiple" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Add Customer"
                component={CustomerEntryScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="card-plus-outline" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="My Profile"
                component={ProfileScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="account" color={color} size={size} />
                }}
            />
        </Drawer.Navigator>
    );
};

const styles = StyleSheet.create({
    drawerHeader: {
        padding: 24,
        paddingTop: 48, // Status bar spacing
        marginTop: -5, // Remove default top margin if any
        marginBottom: 10,
    },
    drawerItems: {
        paddingHorizontal: 10,
    }
});

export default MainNavigator;
