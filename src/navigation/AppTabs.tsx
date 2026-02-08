import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ProfileScreen } from '../screens/ProfileScreen';
import { CalendarStack } from './CalendarStack';
import { Text } from 'react-native';

export type AppTabParamList = {
  Calendar: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

export const AppTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#0b0b0b', borderTopColor: '#222' },
        tabBarActiveTintColor: '#7dd3fc',
        tabBarInactiveTintColor: '#aaa',
      }}
    >
      <Tab.Screen
        name="Calendar"
        component={CalendarStack}
        options={{
          tabBarIcon: () => {
            return <Text>📅</Text>;
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => {
            return <Text>👤</Text>;
          },
        }}
      />
    </Tab.Navigator>
  );
};
