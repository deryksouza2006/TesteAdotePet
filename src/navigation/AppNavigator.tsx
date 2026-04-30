import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import FormScreen from '../screens/FormScreen';
import { Pet } from '../types/Pet';

export type RootStackParamList = {
  HomeScreen: undefined;
  DetailsScreen: { pet: Pet };
  FormScreen: { pet: Pet };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const PRIMARY_COLOR = '#0d5f6e';

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: PRIMARY_COLOR },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        headerBackTitle: '',
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DetailsScreen"
        component={DetailsScreen}
        options={{ title: 'Detalhes do Pet' }}
      />
      <Stack.Screen
        name="FormScreen"
        component={FormScreen}
        options={{ title: 'Solicitação de Adoção' }}
      />
    </Stack.Navigator>
  );
}
