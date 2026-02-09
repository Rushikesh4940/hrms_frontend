import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { View, StyleSheet } from 'react-native';
import { Text, Avatar, useTheme, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Placeholder Screens for Admin
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import AdminUserManagementScreen from '../screens/admin/AdminUserManagementScreen';
import AdminPayrollConfigScreen from '../screens/admin/AdminPayrollConfigScreen';
// Reusing some screens for now or placeholding
import ProfileScreen from '../screens/ProfileScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
    const theme = useTheme();
    return (
        <DrawerContentScrollView {...props} style={{ backgroundColor: theme.colors.background }}>
            <View style={[styles.drawerHeader, { backgroundColor: theme.colors.tertiary }]}>
                <Avatar.Text
                    size={60}
                    label="HR"
                    style={{ backgroundColor: theme.colors.surface, marginBottom: 10 }}
                    color={theme.colors.tertiary}
                />
                <Text variant="titleMedium" style={{ color: theme.colors.onPrimary, fontWeight: 'bold' }}>HR Administrator</Text>
                <Text variant="bodySmall" style={{ color: theme.colors.onPrimary }}>System Access</Text>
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

const AdminNavigator = () => {
    const theme = useTheme();
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: true,
                headerStyle: { backgroundColor: theme.colors.tertiary },
                headerTintColor: theme.colors.onPrimary,
            }}
        >
            <Drawer.Screen
                name="HR Dashboard"
                component={AdminDashboardScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="view-dashboard-outline" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="User Management"
                component={AdminUserManagementScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="account-cog" color={color} size={size} />
                }}
            />
            <Drawer.Screen
                name="Payroll Config"
                component={AdminPayrollConfigScreen}
                options={{
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="cash-settings" color={color} size={size} />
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

export default AdminNavigator;
