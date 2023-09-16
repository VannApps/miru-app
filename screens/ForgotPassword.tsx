import React, { useState } from "react";
import Toast from "react-native-toast-message";
import { Text, TextInput, View, KeyboardAvoidingView, TouchableOpacity, ScrollView, Pressable } from "react-native";
import { AuthErrorCodes, AuthError } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";
import * as auth from 'firebase/auth'
import InputField from "../components/InputField";

export default function ForgotPassword({ navigation }) {
    const [email, setEmail] = useState("")

    function register() {
        if (!email) return;

        auth.sendPasswordResetEmail(auth.getAuth(), email).then(() => {
            Toast.show({
                type: 'info',
                text1: "Please check your email to reset your password",
                position: 'top',
                visibilityTime: 5000,
                autoHide: true,
                onPress() {
                    Toast.hide()
                },
            })
        }).catch((err: AuthError) => {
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
                    <Text className="text-white text-2xl font-bold">Reset Your Password</Text>
                    <Text className="text-xs text-white/60 mt-2">Please enter your email to reset a password</Text>
                </View>

                <InputField
                    onChange={(input) => setEmail(input)}
                    placeHolder="Email"
                    title="Email"
                    value={email}
                    secureTextEntry={false}
                    icon="envelope"
                />


                <View className="mt-10 flex-row justify-center items-center">
                    <Text className="text-white text-center">Already have an account?</Text>
                    <Pressable onPress={() => navigation.navigate("Login")}>
                        <Text className="text-[#6B53FE] text-center ml-2 font-bold">Sign In</Text>
                    </Pressable>
                </View>

            </ScrollView>

            <View className="px-6 mb-10">
                <TouchableOpacity onPress={() => register()} className="bg-[#6B53FE] rounded-full w-full mt-4">
                    <Text className="text-center font-bold text-white text-base py-4">Reset My Password</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}