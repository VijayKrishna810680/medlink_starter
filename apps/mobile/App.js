import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import OnboardingScreen from './screens/OnboardingScreen';
import FeedScreen from './screens/FeedScreen';
import JobsScreen from './screens/JobsScreen';
import CMEScreen from './screens/CMEScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName="Onboarding">
        <Tab.Screen name="Onboarding" component={OnboardingScreen} />
        <Tab.Screen name="Feed" component={FeedScreen} />
        <Tab.Screen name="Jobs" component={JobsScreen} />
        <Tab.Screen name="CME" component={CMEScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
