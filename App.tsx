import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AboutScreen } from '@/screens/AboutScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { ToolsListScreen } from '@/screens/ToolsListScreen';
import { palette, typography } from '@/theme/tokens';
import type { RootStackParamList } from '@/types/ui/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: palette.surface },
            headerTintColor: palette.textPrimary,
            headerTitleStyle: {
              fontSize: typography.titleMd.fontSize,
              fontWeight: typography.titleMd.fontWeight,
            },
            contentStyle: { backgroundColor: palette.background },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio · Aidea' }} />
          <Stack.Screen
            name="ToolsList"
            component={ToolsListScreen}
            options={{ title: 'Herramientas' }}
          />
          <Stack.Screen name="About" component={AboutScreen} options={{ title: 'Acerca de' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
