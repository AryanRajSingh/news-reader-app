// MainTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import BookmarksScreen from './screens/BookmarksScreen';
import { FontAwesome } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';

const Tab = createBottomTabNavigator();

export default function MainTabs({ isDark, toggleTheme }) {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerRight: () => (
          <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 15 }}>
            <FontAwesome
              name={isDark ? 'sun-o' : 'moon-o'}
              size={22}
              color={isDark ? '#FFD700' : colors.primary}
            />
          </TouchableOpacity>
        ),
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'newspaper-o';
          else if (route.name === 'Bookmarks') iconName = 'bookmark';
          return <FontAwesome name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {props => <HomeScreen {...props} isDark={isDark} />}
      </Tab.Screen>
      <Tab.Screen name="Bookmarks">
        {props => <BookmarksScreen {...props} isDark={isDark} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
