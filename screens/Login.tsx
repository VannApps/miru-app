import React, { useState } from "react";
import Toast from "react-native-toast-message";
import { StackActions } from '@react-navigation/native';
import * as auth from 'firebase/auth'
import { createUserWithEmailAndPassword, updateProfile, AuthErrorCodes, AuthError, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, TouchableOpacity, View, ScrollView, Pressable, ToastAndroid } from "react-native";
import InputField from "../components/InputField";

export default function Login({ navigation }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function login() {
        if (!email || !password) return;

        auth.signInWithEmailAndPassword(auth.getAuth(), email, password)
            .catch((err: AuthError) => {
                if (err.code === AuthErrorCodes.INVALID_EMAIL) {
                    Toast.show({
                        type: 'error',
                        text1: "Invalid Email",
                        position: 'top',
                        visibilityTime: 5000,
                        autoHide: true,
                        onPress() {
                            Toast.hide()
                        },
                    })
                }

                if (err.code === AuthErrorCodes.INVALID_PASSWORD || err.code == AuthErrorCodes.USER_DELETED) {
                    Toast.show({
                        type: 'error',
                        text1: "Wrong Password or Wrong Email",
                        position: 'top',
                        visibilityTime: 5000,
                        autoHide: true,
                        onPress() {
                            Toast.hide()
                        },
                    })
                }

                if (err.code === AuthErrorCodes.NETWORK_REQUEST_FAILED) {
                    Toast.show({
                        type: 'error',
                        text1: "Network Error",
                        position: 'top',
                        visibilityTime: 5000,
                        autoHide: true,
                        onPress() {
                            Toast.hide()
                        },
                    })
                }

                if (err.code === AuthErrorCodes.INTERNAL_ERROR) {
                    Toast.show({
                        type: 'error',
                        text1: "Internal Error",
                        position: 'top',
                        visibilityTime: 5000,
                        autoHide: true,
                        onPress() {
                            Toast.hide()
                        },
                    })
                }
            })
    }

    return (
        <SafeAreaView className="flex-1 justify-between">
            <ScrollView className="px-6 py-10">
                <View>
                    <Text className="text-white text-2xl font-bold">Welcome Back 👋</Text>
                    <Text className="text-xs text-white/60 mt-2">Please enter your email & password to login to your account.</Text>
                </View>

                <InputField
                    onChange={(input) => setEmail(input)}
                    placeHolder="Email"
                    title="Email"
                    value={email}
                    secureTextEntry={false}
                    icon="envelope"
                />

                <InputField
                    onChange={(input) => setPassword(input)}
                    placeHolder="Password"
                    title="Password"
                    value={password}
                    secureTextEntry
                    icon="lock"
                />

                <View className="mt-5 flex-row">
                    <Pressable onPress={() => navigation.navigate("ForgotPassword")}>
                        <Text className="text-[#6B53FE] text-center font-bold">I Forgot My Password</Text>
                    </Pressable>
                </View>

                <View className="mt-10 flex-row justify-center items-center">
                    <Text className="text-white text-center">Don't have an account?</Text>
                    <Pressable onPress={() => navigation.navigate("Register")}>
                        <Text className="text-[#6B53FE] text-center ml-2 font-bold">Sign Up</Text>
                    </Pressable>
                </View>

            </ScrollView>

            <View className="px-6 mb-10">
                <TouchableOpacity onPress={() => login()} className="bg-[#6B53FE] rounded-full w-full mt-4">
                    <Text className="text-center font-bold text-white text-base py-4">Sign In</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}