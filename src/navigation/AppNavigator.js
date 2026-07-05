import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import library ikon bawaan Expo
import { Ionicons } from '@expo/vector-icons';

// Import semua halaman
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Pengaturan Tab Bawah (Ditambah logika ikon)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // Logika untuk menentukan ikon berdasarkan nama halaman
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Keranjang') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Profil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          // Mengembalikan komponen ikon
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Warna ikon saat aktif (Maroon) dan tidak aktif (Abu-abu)
        tabBarActiveTintColor: '#800000',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { paddingBottom: 5, paddingTop: 5, height: 60 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Keranjang" component={CartScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// 2. Pengaturan Alur Halaman (Dimulai dari Login)
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* Halaman Login */}
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        
        {/* Halaman Tab Utama (Home, Keranjang, Profil) */}
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        
        {/* Halaman Detail */}
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detail Produk' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}