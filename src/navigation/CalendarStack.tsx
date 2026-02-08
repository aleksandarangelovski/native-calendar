import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CalendarScreen } from '../screens/CalendarScreen';
import { CreateOrUpdateEventScreen } from '../screens/CreateOrUpdateEventScreen';

export type CalendarStackParamList = {
  CalendarHome: undefined;
  CreateEvent: { date?: string } | undefined;
  EditEvent: { eventId: string };
};

const Stack = createNativeStackNavigator<CalendarStackParamList>();

export const CalendarStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="CalendarHome" component={CalendarScreen} />
      <Stack.Screen name="CreateEvent" component={CreateOrUpdateEventScreen} />
      <Stack.Screen name="EditEvent" component={CreateOrUpdateEventScreen} />
    </Stack.Navigator>
  );
};
