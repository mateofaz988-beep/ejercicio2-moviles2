import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

import FormularioScreen from '../screens/FormularioScreen';
import WelcomScreen from '../screens/WelcomScreen'; 
import PeliculasSceen from '../screens/PeliculasSceen'; 
import JuegosScreen from '../screens/JuegosScreen';
import MusicaScreen from '../screens/MusicaScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Top = createMaterialTopTabNavigator();

function MyTop() {
  return (
    <Top.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 12, fontWeight: 'bold' },
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: 'gray',
        tabBarIndicatorStyle: { backgroundColor: '#2196F3' },
      }}
    >
      <Top.Screen name='Pelicula' component={PeliculasSceen} />
      <Top.Screen name='Juegos' component={JuegosScreen} />
      <Top.Screen name='Musica' component={MusicaScreen} />
    </Top.Navigator>
  );
}

function MyDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerStyle: { backgroundColor: '#f5f5f5', width: 240 },
        drawerActiveTintColor: '#2196F3',
      }}
    >
      <Drawer.Screen name='Formulario' component={FormularioScreen} />
      <Drawer.Screen name='Multimedia' component={MyTop} />
    </Drawer.Navigator>
  );
}

function MyStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name='Welcome' component={WelcomScreen} />
      <Stack.Screen name='Drawer' component={MyDrawer} />
    </Stack.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}