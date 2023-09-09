import React, { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import "../styles";
import Loading from "../components/Loading";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import BackHome from "../components/BackHome";
import { getUserData, patchUserData } from "../lib/fetchUser";
import { StackActions } from '@react-navigation/native';
import Toast from "react-native-toast-message";

interface account {
    created: string;
    email: string;
    id: string;
    name: string;
    password: string;
}

export default function Edit({ navigation }) {
    const [account, setAccount] = useState<account>()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [reEnterPassword, setReEnterPassword] = useState("")

    useEffect(() => {
        getAccount()
    }, [])

    async function getAccount() {
        const accountData = await getUserData()
        await setAccount(accountData)
        await setUsername(accountData.name)
        await setEmail(accountData.email)
        await setPassword(accountData.password)
    }

    async function patchUser() {
        if (password !== reEnterPassword) {
            Toast.show({
                type: 'error',
                text1: 'Passwords do not match',
                position: 'top',
                visibilityTime: 5000,
                autoHide: true,
                onPress() {
                    Toast.hide()
                },
            });

            return
        }

        const data = await patchUserData(account.id, username, email, password)

        if (data.error) {
            Toast.show({
                type: 'error',
                text1: data.error,
                position: 'top',
                visibilityTime: 5000,
                autoHide: true,
                onPress() {
                    Toast.hide()
                },
            });

            return
        }

        Toast.show({
            type: 'info',
            text1: `Logged in as ${data.data.name}`,
            position: 'top',
            visibilityTime: 5000,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });

        navigation.dispatch(StackActions.replace('Home'));
    }

    if (!account) {
        return (
            <Loading />
        )
    }

    return (
        <ScrollView className="px-6 pt-10 pb-10">
            <View className="flex flex-row items-center">
                <BackHome navigation={navigation} />
                <Text className="text-white font-bold text-2xl ml-4">Edit Account</Text>
            </View>

            <Text className="text-white font-bold mt-5 text-lg">Username</Text>
            <TextInput
                className=" text-white text-base bg-[#3b3c63] px-6 py-2 min-w-full rounded-md font-bold"
                placeholder="Username"
                placeholderTextColor="#ffffff95"
                value={username}
                onChangeText={(input) => setUsername(input)}
            />

            <Text className="text-white font-bold mt-5 text-lg">Email</Text>
            <TextInput
                className=" text-white text-base bg-[#3b3c63] px-6 py-2 min-w-full rounded-md font-bold"
                placeholder="Email"
                placeholderTextColor="#ffffff95"
                value={email}
                onChangeText={(input) => setEmail(input)}
            />

            <Text className="text-white font-bold mt-5 text-lg">Password</Text>
            <TextInput
                className=" text-white text-base bg-[#3b3c63] px-6 py-2 min-w-full rounded-md font-bold"
                placeholder="Password"
                placeholderTextColor="#ffffff95"
                value={password}
                secureTextEntry
                onChangeText={(input) => setPassword(input)}
            />

            <Text className="text-white font-bold mt-5 text-lg">Re-enter Password</Text>
            <TextInput
                className=" text-white text-base bg-[#3b3c63] px-6 py-2 min-w-full rounded-md font-bold"
                placeholder="Re-enter Password"
                placeholderTextColor="#ffffff95"
                value={reEnterPassword}
                secureTextEntry
                onChangeText={(input) => setReEnterPassword(input)}
            />

            <TouchableOpacity className="mt-16" onPress={() => patchUser()}>
                <View className="flex flex-row items-center justify-center bg-[#3b3c63] rounded-md py-2">
                    <Text className="text-white font-bold text-lg">Save</Text>
                </View>
            </TouchableOpacity>

        </ScrollView>
    );
}
