import React from 'react';
import { Pressable, Platform } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ConfigScreen from '../screens/ConfigScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const colors = {
  primary: '#4f46e5',
  dark: '#111827',
  muted: '#6b7280',
  border: '#e5e7eb',
  white: '#ffffff',
};

function baseStackOptions() {
  return {
    headerStyle: {
      backgroundColor: colors.white,
      borderBottomColor: colors.border,
      shadowColor: 'transparent',
    },
    headerTintColor: colors.dark,
    headerTitleStyle: { fontWeight: '700' },
    headerTitleAlign: 'center',
  };
}

function drawerHeaderButton(navigation) {
  // Determine if a drawer is available on this navigator or its parents
  const parent = navigation && typeof navigation.getParent === 'function' ? navigation.getParent() : null;
  const hasDrawerToggle = (navigation && typeof navigation.toggleDrawer === 'function') ||
    (parent && typeof parent.toggleDrawer === 'function');

  if (hasDrawerToggle) {
    const handlePress = () => {
      try {
        if (navigation && typeof navigation.toggleDrawer === 'function') {
          navigation.toggleDrawer();
          return;
        }

        if (parent && typeof parent.toggleDrawer === 'function') {
          parent.toggleDrawer();
          return;
        }
      } catch (e) {
        // ignore
      }
    };

    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [{ marginLeft: 16, opacity: pressed ? 0.6 : 1 }]}
      >
        <Ionicons name="menu-outline" size={28} color={colors.dark} />
      </Pressable>
    );
  }

  // If no drawer exists, show a back button when possible
  if (navigation && typeof navigation.canGoBack === 'function' && navigation.canGoBack()) {
    return (
      <Pressable
        onPress={() => navigation.goBack()}
        style={({ pressed }) => [{ marginLeft: 8, opacity: pressed ? 0.6 : 1 }]}
      >
        <Ionicons name="chevron-back-outline" size={28} color={colors.dark} />
      </Pressable>
    );
  }

  return null;
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={({ navigation }) => ({
      ...baseStackOptions(),
      headerLeft: () => drawerHeaderButton(navigation),
    })}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Inicio',
        }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          title: 'Detalle',
        }}
      />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={({ navigation }) => ({
      ...baseStackOptions(),
      headerLeft: () => drawerHeaderButton(navigation),
    })}>
      <Stack.Screen
        name="ProfileHome"
        component={ProfileScreen}
        options={{
          title: 'Perfil',
        }}
      />
    </Stack.Navigator>
  );
}

function ConfigStack() {
  return (
    <Stack.Navigator screenOptions={({ navigation }) => ({
      ...baseStackOptions(),
      headerLeft: () => drawerHeaderButton(navigation),
    })}>
      <Stack.Screen
        name="ConfigHome"
        component={ConfigScreen}
        options={{
          title: 'Configuración',
        }}
      />
    </Stack.Navigator>
  );
}
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            HomeTab: 'home-outline',
            ProfileTab: 'person-outline',
            ConfigTab: 'calculator-outline',
          };

          return <Ionicons name={icons[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ tabBarLabel: 'Inicio', title: 'Inicio' }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ tabBarLabel: 'Perfil', title: 'Perfil' }} />
      <Tab.Screen name="ConfigTab" component={ConfigStack} options={{ tabBarLabel: 'Configuración', title: 'Configuración' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  // Detect whether reanimated provides the gesture handler hook required by
  // the modern Drawer implementation. If not present (or on web) fall back
  // to a bottom tabs navigator to avoid runtime crashes.
  let hasGestureHandlerHook = false;
  try {
    // eslint-disable-next-line global-require
    const Reanimated = require('react-native-reanimated');
    hasGestureHandlerHook = typeof Reanimated.useAnimatedGestureHandler === 'function';
  } catch (e) {
    hasGestureHandlerHook = false;
  }

  // Prefer Drawer only when the modern gesture hook exists and platform is not web
  if (hasGestureHandlerHook && Platform.OS !== 'web') {
    return (
      <Drawer.Navigator
        useLegacyImplementation={false}
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: colors.primary,
          drawerInactiveTintColor: colors.dark,
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: '600',
          },
          drawerStyle: {
            backgroundColor: colors.white,
          },
        }}
      >
        <Drawer.Screen
          name="HomeDrawer"
          component={HomeStack}
          options={{ drawerLabel: 'Inicio' }}
        />
        <Drawer.Screen
          name="ProfileDrawer"
          component={ProfileStack}
          options={{ drawerLabel: 'Perfil' }}
        />
        <Drawer.Screen
          name="ConfigDrawer"
          component={ConfigStack}
          options={{ drawerLabel: 'Configuración' }}
        />
      </Drawer.Navigator>
    );
  }

  return <TabNavigator />;
}
