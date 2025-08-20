import 'react-native-gesture-handler';
import React, { useState, useMemo, Component } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  Provider as PaperProvider,
  DefaultTheme,
  DarkTheme,
  useTheme,
} from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import BookmarksScreen from './screens/BookmarksScreen';
import { FontAwesome } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: 'red', fontSize: 18 }}>Something went wrong.</Text>
          <Text>{String(this.state.error)}</Text>
        </View>
      );
    }
    return this.props.children;
  }
}

// Functional component to render the theme toggle icon in the header, using current theme colors
function ThemeToggleButton({ toggleTheme, isDark }) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={{ marginRight: 15 }}
      accessibilityLabel="Toggle light/dark mode"
    >
      <FontAwesome
        name={isDark ? 'sun-o' : 'moon-o'}
        size={22}
        // color={isDark ? '#FFD700' : theme.colors.primary}
         color={isDark ? '#FFD700' : theme.colors.text}
      />
    </TouchableOpacity>
  );
}

export default function App() {
  // State for theme mode
  const [isDark, setIsDark] = useState(false);

  // Memoized theme object for performance
  const theme = useMemo(() => (isDark ? DarkTheme : DefaultTheme), [isDark]);

  // Toggle theme function
  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <PaperProvider theme={theme}>
      <ErrorBoundary>
        <NavigationContainer theme={theme}>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              // Header right button to toggle dark/light mode
              headerRight: () => <ThemeToggleButton toggleTheme={toggleTheme} isDark={isDark} />,
              // Tab bar icons
              tabBarIcon: ({ color, size }) => {
                let iconName;
                if (route.name === 'Home') iconName = 'newspaper-o';
                else if (route.name === 'Bookmarks') iconName = 'bookmark';
                return <FontAwesome name={iconName} size={size} color={color} />;
              },
            })}
          >
            {/* Pass down isDark as prop to screens so they can read theme styles */}
            <Tab.Screen name="Home">
              {props => <HomeScreen {...props} isDark={isDark} />}
            </Tab.Screen>
            <Tab.Screen name="Bookmarks">
              {props => <BookmarksScreen {...props} isDark={isDark} />}
            </Tab.Screen>
          </Tab.Navigator>
        </NavigationContainer>
      </ErrorBoundary>
    </PaperProvider>
  );
}
