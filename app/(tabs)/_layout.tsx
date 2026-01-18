import { Tabs } from 'expo-router';
import { BookOpen, Newspaper, ShoppingBag, User } from 'lucide-react-native';
import React from 'react';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useUser } from '@/context/UserContext';

export default function TabLayout() {
  const { user } = useUser();
  const colorScheme = useColorScheme();
  const activeColor = Colors[colorScheme ?? 'light'].tint;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeColor,
        headerStyle: {
          backgroundColor: Colors[colorScheme ?? 'light'].surface,
        },
        headerShadowVisible: false,
        headerTitleStyle: {
          fontWeight: '700',
        },
        tabBarStyle: {
          backgroundColor: Colors[colorScheme ?? 'light'].surface,
          borderTopColor: Colors[colorScheme ?? 'light'].border,
          display: user ? 'flex' : 'none', // Hide tab bar if no user
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: user ? 'Syllabus' : 'Welcome',
          tabBarIcon: ({ color, size }) => <BookOpen size={size} color={color} />,
          headerShown: !!user, // Hide header on registration page (index)
        }}
      />
      <Tabs.Screen
        name="papers"
        options={{
          title: 'Papers',
          tabBarIcon: ({ color, size }) => <Newspaper size={size} color={color} />,
          href: user ? undefined : null, // Hide tab if no user
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: 'Market',
          tabBarIcon: ({ color, size }) => <ShoppingBag size={size} color={color} />,
          href: user ? undefined : null, // Hide tab if no user
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
          href: user ? undefined : null, // Hide tab if no user
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
