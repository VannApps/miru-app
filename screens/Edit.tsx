import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import "../styles";
import Loading from "../components/Loading";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import BackHome from "../components/BackHome";
import { getUserData } from "../lib/fetchUser";
import { StackActions } from '@react-navigation/native';
import InputField from "../components/InputField";
import axios from "axios";
import config from "../config.json";
import * as auth from 'firebase/auth'

export default function Edit({ navigation }) {
    const [username, setUsername] = useState("")
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        getAccount()
    }, [])

    async function getAccount() {
        const accountData = await getUserData()
        setUsername(accountData.name)
        setLoaded(true)
    }

    async function patchUser() {
        if (!username) return;

        const token = await auth.getIdToken(auth.getAuth().currentUser)

        await axios.patch(`${config['API_BASE_URL']}/user`, {
            username: username,
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        navigation.dispatch(StackActions.replace('Home'));
    }

    if (!loaded) {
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

            <InputField
                onChange={(input) => setUsername(input)}
                placeHolder="Username"
                title="Username"
                value={username}
                secureTextEntry={false}
                icon="user"
            />

            <TouchableOpacity className="mt-10" onPress={() => patchUser()}>
                <View className="flex flex-row items-center justify-center bg-[#6B53FE] rounded-md py-2">
                    <Text className="text-white font-bold text-lg">Save</Text>
                </View>
            </TouchableOpacity>

        </ScrollView>
    );
}
