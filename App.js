// App.js
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import RecentScreen from './src/screens/RecentScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');

  // Navigation object to simulate react-navigation
  const navigation = {
    navigate: (screenName) => {
      setCurrentScreen(screenName.toLowerCase());
    },
    goBack: () => {
      setCurrentScreen('home');
    },
  };

  // Handle splash screen animation end
  const handleSplashEnd = () => {
    setCurrentScreen('home');
  };

  // Render current screen
  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return (
          <>
            <SplashScreen onAnimationEnd={handleSplashEnd} />
            <StatusBar style="light" />
          </>
        );
      case 'home':
        return (
          <>
            <HomeScreen navigation={navigation} />
            <StatusBar style="dark" />
          </>
        );
      case 'favorites':
        return (
          <>
            <FavoritesScreen navigation={navigation} />
            <StatusBar style="dark" />
          </>
        );
      case 'recent':
        return (
          <>
            <RecentScreen navigation={navigation} />
            <StatusBar style="dark" />
          </>
        );
      default:
        return (
          <>
            <HomeScreen navigation={navigation} />
            <StatusBar style="dark" />
          </>
        );
    }
  };

  return renderCurrentScreen();
}