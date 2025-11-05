import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginGlobal from '../screens/LoginGlobal';
import LoginInline from '../screens/LoginInline';
import LoginInternal from '../screens/LoginInternal';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName="LoginGlobal">
      <Stack.Screen name="LoginGlobal" component={LoginGlobal} options={{ title: 'Global Styled Login' }} />
      <Stack.Screen name="LoginInline" component={LoginInline} options={{ title: 'Inline Styled Login' }} />
      <Stack.Screen name="LoginInternal" component={LoginInternal} options={{ title: 'Internal Styled Login' }} />
    </Stack.Navigator>
  );
}
