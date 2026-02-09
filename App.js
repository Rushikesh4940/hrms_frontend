import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { theme } from './src/theme';
import LoginScreen from './src/screens/LoginScreen';

import MainNavigator from './src/navigation/MainNavigator';
import AdminNavigator from './src/navigation/AdminNavigator';
import ManagerNavigator from './src/navigation/ManagerNavigator';

import AdminAddEditUserScreen from './src/screens/admin/AdminAddEditUserScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false, animationEnabled: true }}>
          <Stack.Screen name="Login" component={LoginScreen} />

          <Stack.Screen name="Main" component={MainNavigator} />
          <Stack.Screen name="Admin" component={AdminNavigator} />
          <Stack.Screen name="Manager" component={ManagerNavigator} />
          <Stack.Screen name="AdminAddEditUser" component={AdminAddEditUserScreen} options={{ headerShown: true, title: 'Manage User' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
