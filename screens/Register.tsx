import React, { useState } from "react";
import Toast from "react-native-toast-message";
import { Text, TextInput, View, KeyboardAvoidingView, TouchableOpacity, ScrollView, Pressable } from "react-native";
import { AuthErrorCodes, AuthError } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";
import * as auth from 'firebase/auth'
import axios from "axios";
import config from "../config.json";
import InputField from "../components/InputField";

export default function Register({ navigation }) {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function register() {
        if (!email || !password || !username) return;

        auth.createUserWithEmailAndPassword(auth.getAuth(), email, password).then(
            async ({ user }) => {
                user.getIdToken().then(token => {
                    axios.post(`${config['API_BASE_URL']}/user`, {
                        username: username,
                        password: password
                    }, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }).then(() => {
                        auth.signInWithEmailAndPassword(auth.getAuth(), email, password)
                    })
                })
            }
        ).catch((err: AuthError) => {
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

            if (err.code === AuthErrorCodes.EMAIL_EXISTS) {
                Toast.show({
                    type: 'error',
                    text1: "Email already exists",
                    position: 'top',
                    visibilityTime: 5000,
                    autoHide: true,
                    onPress() {
                        Toast.hide()
                    },
                })
            }

            if (err.code === AuthErrorCodes.WEAK_PASSWORD) {
                Toast.show({
                    type: 'error',
                    text1: "Weak Password",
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
                    <Text className="text-white text-2xl font-bold">Create Your Account 👋</Text>
                    <Text className="text-xs text-white/60 mt-2">Please enter your email & password to create an account.</Text>
                </View>

                <InputField
                    onChange={(input) => setUsername(input)}
                    placeHolder="Username"
                    title="Username"
                    value={username}
                    secureTextEntry={false}
                    icon="user"
                />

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

                <Text className="text-white/60 font-bold text-xs mt-10">By creating account, you are agree with Terms & Privacy Policy</Text>

                <View className="mt-10 flex-row justify-center items-center">
                    <Text className="text-white text-center">Already have an account?</Text>
                    <Pressable onPress={() => navigation.navigate("Login")}>
                        <Text className="text-[#6B53FE] text-center ml-2 font-bold">Sign In</Text>
                    </Pressable>
                </View>

            </ScrollView>

            <View className="px-6 mb-10">
                <TouchableOpacity onPress={() => register()} className="bg-[#6B53FE] rounded-full w-full mt-4">
                    <Text className="text-center font-bold text-white text-base py-4">Sign Up</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}