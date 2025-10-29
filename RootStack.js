// src/navigation/RootStack.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import IntroScreen from '../screens/IntroScreen';
import MainScreen from '../screens/MainScreen';
import ResultScreen from '../screens/ResultScreen';

import IntroSeries from '../screens/IntroSeries';
import MainSeries from '../screens/MainSeries';
import ResultSeries from '../screens/ResultSeries';

import NoTrustIntro from '../screens/NoTrustIntro';
import NoTrustList from '../screens/NoTrustList';
import NoTrustIntroSeries from '../screens/NoTrustIntroSeries';
import NoTrustListSeries from '../screens/NoTrustListSeries';

import StarScreen from '../screens/StarScreen';
import StarTop8Screen from '../screens/StarTop8Screen';
import TopMoviesScreen from '../screens/TopMoviesScreen';
import TopSeriesScreen from '../screens/TopSeriesScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />

      <Stack.Screen name="Intro" component={IntroScreen} />
      <Stack.Screen name="Main" component={MainScreen} />
      <Stack.Screen name="Result" component={ResultScreen} />

      <Stack.Screen name="IntroSeries" component={IntroSeries} />
      <Stack.Screen name="MainSeries" component={MainSeries} />
      <Stack.Screen name="ResultSeries" component={ResultSeries} />

      <Stack.Screen name="NoTrustIntro" component={NoTrustIntro} />
      <Stack.Screen name="NoTrustList" component={NoTrustList} />
      <Stack.Screen name="NoTrustIntroSeries" component={NoTrustIntroSeries} />
      <Stack.Screen name="NoTrustListSeries" component={NoTrustListSeries} />

      {/* İSİMLERİ BURADA DÜZELTTİK */}
      <Stack.Screen name="TopMovies" component={TopMoviesScreen} />
      <Stack.Screen name="TopSeries" component={TopSeriesScreen} />

      <Stack.Screen name="Star" component={StarScreen} />
      <Stack.Screen name="StarTop8" component={StarTop8Screen} />
    </Stack.Navigator>
  );
}
