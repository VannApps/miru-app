// @ts-nocheck
import './firebaseConfig'
import "./styles";
import React, { useEffect, useState, useCallback } from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';
import Toast, { ToastConfig } from 'react-native-toast-message';
import { StatusBar } from "expo-status-bar";
import * as ScreenOrientation from 'expo-screen-orientation';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppLovinMAX from "react-native-applovin-max";
import * as auth from 'firebase/auth';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';

// Screen
import Home from "./screens/Home";
import Search from "./screens/Search";
import History from "./screens/History";
import Saved from "./screens/Saved";
import Watch from "./screens/Watch";
import Info from "./screens/Info";
import { Text, View } from "react-native";
import Account from "./screens/Account";
import Register from "./screens/Register";
import Login from "./screens/Login";
import Edit from "./screens/Edit";
import ForgotPassword from './screens/ForgotPassword';

const toastConfig: ToastConfig = {
  info: ({ text1 }) => (
    <View className="flex justify-center items-center w-full">
      <Text className="text-white bg-[#6B53FE] px-6 py-2 rounded-md font-bold">{text1}</Text>
    </View>
  ),
  error: ({ text1 }) => (
    <View className="flex justify-center items-center w-full">
      <Text className="text-white bg-[#aa1508] px-6 py-2 rounded-md font-bold">{text1}</Text>
    </View>
  )
};

SplashScreen.preventAutoHideAsync();

function App() {
  const [initialized, setInitialized] = useState(false);
  const [fontLoaded, setFontLoaded] = useState(false);
  const [user, setUser] = useState();

  async function onAuthStateChanged(user) {
    setUser(user);
    if (!initialized) setInitialized(true);
  }

  useEffect(() => {
    const subscriber = auth.getAuth().onAuthStateChanged(onAuthStateChanged)
    return subscriber;
  }, [])

  useEffect(() => {
    const requestNotificationPermisions = async () => {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();

      if (existingStatus !== 'granted') {
        await Notifications.requestPermissionsAsync();
      }

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        });
      }
    }

    requestNotificationPermisions()
  }, [])

  useEffect(() => {
    ScreenOrientation.unlockAsync();
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    AppLovinMAX.setUserId(auth.getAuth().currentUser.uid)
    AppLovinMAX.initialize("dwmKuDrOhNHPPXZ2vv2p620RJwIxiGGbv0WlXR9EaWoueM9974Vr7IPl6opMkqFXxohsVVf2oILDEcZBFkTA32").then(configuration => {
      console.log("AppLovin MAX SDK initialized")
    }).catch(error => {
      console.log(error)
    });
  }, [user])

  useEffect(() => {
    Font.loadAsync({
      'SlacksideOne-Regular': require('./assets/fonts/SlacksideOne-Regular.ttf'),
      'Righteous-Regular': require('./assets/fonts/Righteous-Regular.ttf'),
      'Ysabeauinfant': require('./assets/fonts/YsabeauInfant-VariableFont_wght.ttf'),
      'Belanosima-Regular': require('./assets/fonts/Belanosima-Regular.ttf'),
    }).then(() => {
      setFontLoaded(true);
    })
  }, [])

  useEffect(() => {
    if (initialized && fontLoaded) {
      setTimeout(async () => await SplashScreen.hideAsync(), 1000);
    }
  }, [initialized, fontLoaded])

  if (!user) return noUser()

  return allInitialized()
}

const noUser = () => {
  const noUserStack = createStackNavigator();

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={{ colors: { text: "#fff", background: "#161617" } }}>
        <noUserStack.Navigator screenOptions={{ headerShown: false }}>
          <noUserStack.Screen name="Register" component={Register} />
          <noUserStack.Screen name="ForgotPassword" component={ForgotPassword} />
          <noUserStack.Screen name="Login" component={Login} />
        </noUserStack.Navigator>
        <Toast config={toastConfig} />
        <StatusBar backgroundColor="#161617" style="light" />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

const allInitialized = () => {
  const Stack = createStackNavigator();

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={{ colors: { text: "#fff", background: "#161617" } }}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Search" component={Search} />
          <Stack.Screen name="Saved" component={Saved} />
          <Stack.Screen name="History" component={History} />
          <Stack.Screen name="Account" component={Account} />
          <Stack.Screen name="Info" component={Info} />
          <Stack.Screen name="Watch" component={Watch} />
          <Stack.Screen name="Edit" component={Edit} />
        </Stack.Navigator>
        <Toast config={toastConfig} />
        <StatusBar backgroundColor="#161617" style="light" />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App