import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import your screens
import HomeScreen from './screens/HomeScreen';
import Chat from './screens/Chat';
import ProfileScreen from './screens/ProfileScreen';
import QoutesScreen from './screens/QuotesScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === 'Home') iconName = 'home';
              else if (route.name === 'InspireMe') iconName = 'sparkles';
              else if (route.name === 'chats') iconName = 'chatbubbles';
              else if (route.name === 'Inspire') iconName = 'sparkles';
              else if (route.name === 'Booking') iconName = 'calendar';
              else if (route.name === 'Profile') iconName = 'person-circle';
    
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#B76E79',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="InspireMe" component={QoutesScreen} />
          <Tab.Screen name="chats" component={Chat} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      );
    }
  