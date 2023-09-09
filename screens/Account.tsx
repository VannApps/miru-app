import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import "../styles";
import Loading from "../components/Loading";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import BackHome from "../components/BackHome";
import { getUserData, logoutUser } from "../lib/fetchUser";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Avatar } from 'react-native-elements';
import { StackActions } from '@react-navigation/native';

interface account {
    created: string;
    email: string;
    id: string;
    name: string;
    password: string;
}

export default function Account({ navigation }) {
    const [account, setAccount] = useState<account>()

    useEffect(() => {
        getAccount()
    }, [])

    async function getAccount() {
        const accountData = await getUserData()
        await setAccount(accountData)
    }

    async function logout() {
        await logoutUser()

        navigation.dispatch(StackActions.replace('Login'));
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
                <Text className="text-white font-bold text-2xl ml-4">Account</Text>
            </View>

            <View className="justify-center items-center flex mt-12 mb-12">
                <Avatar
                    size="xlarge"
                    rounded
                    source={{
                        uri: 'https://aniwatch.vannapps.com/icon.png',
                    }}
                    containerStyle={{
                        borderWidth: 3,
                        borderColor: 'white',
                    }}
                />
                <Text className="text-white font-bold text-3xl text-center mt-5">{account.name}</Text>
                <Text className="text-white/40 font-light text-sm mt-2 text-center">{account.email}</Text>
            </View>

            <TouchableOpacity onPress={() => navigation.navigate("Saved")} className="flex flex-row gap-x-3">
                <MaterialCommunityIcons color={"#ffffff"} name={"bookmark"} size={30}></MaterialCommunityIcons>
                <Text className="text-white text-xl font-semibold">My Saved Anime</Text>
            </TouchableOpacity>

            <View className="w-full my-4"></View>

            <TouchableOpacity onPress={() => navigation.navigate("Edit")} className="flex flex-row gap-x-3">
                <MaterialCommunityIcons color={"#ffffff"} name={"cog"} size={30}></MaterialCommunityIcons>
                <Text className="text-white text-xl font-semibold">Edit My Account</Text>
            </TouchableOpacity>

            <View className="w-full my-4"></View>

            <TouchableOpacity onPress={logout} className="flex flex-row gap-x-3">
                <MaterialCommunityIcons color={"#ffffff"} name={"logout"} size={30}></MaterialCommunityIcons>
                <Text className="text-white text-xl font-semibold">Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
