import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { View, StyleSheet } from 'react-native';
import { Text, Avatar, useTheme, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import DashboardScreen from '../screens/DashboardScreen'; // Managers share the basic dashboard for now
import ManagerLeaveScreen from '../screens/manager/ManagerLeaveScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
    const theme = useTheme();
    return (
        <DrawerContentScrollView {...props} style={{ backgroundColor: theme.colors.background }}>
            <View style={[styles.drawerHeader, { backgroundColor: '#FF9800' }]}>
                <Avatar.Text
                    size={60}
                    label="MG"
                    style={{ backgroundColor: theme.colors.surface, marginBottom: 10 }}
                    color="#FF9800"
                />
                <Text variant="titleMedium" style={{ color: theme.colors.onPrimary, fontWeight: 'bold' }}>Team Manager</Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onPrimary }}>Engineering Dept</Text>
            </View>
            <View style={styles.drawerItems}>
                <DrawerItemList {...props} />
                <Divider style={{ marginVertical: 10 }} />
                <DrawerItem
                    label="Logout"
                    onPress={() => props.navigation.navigate('Login')}
                    icon={({ color, size }) => <MaterialCommunityIcons name="logout" color={theme.colors.error} size={size} />}
                    labelStyle={{ color: theme.colors.error }}
                />
            </View>
        </DrawerContentScrollView>
    );
};

const ManagerNavigator = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: true,
                headerStyle: { backgroundColor: '#FF9800' },
                headerTintColor: '#fff',
            }}
        >
            <Drawer.Screen
                name="Manager Dashboard"
                component={DashboardScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="view-dashboard" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Team Leaves"
                component={ManagerLeaveScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="account-check" color={color} size={size} />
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
    drawerHeader: { padding: 24, paddingTop: 48, marginTop: -5, marginBottom: 10 },
    drawerItems: { paddingHorizontal: 10 }
});

export default ManagerNavigator;
