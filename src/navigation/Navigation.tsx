// src/navigation/navigation.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens (we'll create them in the next step)
import CityListScreen from '../screens/CityListScreen';
import HotelListScreen from '../screens/HotelListScreen';

export type RootStackParamList = {
  CityList: undefined; // No params for CityList
  HotelList: { cityId: number }; // HotelList needs a cityId
};

// Create the stack
const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="CityList">
        <Stack.Screen name="CityList" component={CityListScreen} />
        <Stack.Screen name="HotelList" component={HotelListScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
