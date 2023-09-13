import React, { useEffect, useState } from "react";
import { Text, View, ScrollView, TouchableOpacity, Image, ImageBackground } from "react-native";
import "../styles";
import { clearWatchHistory, getWatchHistory } from "../lib/watchHistory";
import Loading from "../components/Loading";
import Toast from "react-native-toast-message";
import BackHome from "../components/BackHome";
import BannerAds from "../components/BannerAds";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { FlatList } from "react-native-gesture-handler";

type animeHistory = {
    image: string;
    id: string;
    title: string
    episode: episode
}

type episode = {
    id: string;
    number: number;
}

export default function History({ navigation }) {
    const [watchHistory, setWatchHistory] = useState<animeHistory[]>()

    useEffect(() => {
        getHistory()
    }, [])

    async function getHistory() {
        const data = await getWatchHistory()
        setWatchHistory(data)
    }

    function clearSaved() {
        Toast.show({
            type: 'info',
            text1: 'Removed',
            position: 'top',
            visibilityTime: 3000,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });
        clearWatchHistory()
        setWatchHistory([])
    }

    if (!watchHistory) {
        return (
            <Loading />
        )
    }

    return (
        <View className="min-h-full">
            <ScrollView className="pt-10 px-6 pb-32 mb-20">
                <View className="flex flex-row justify-between items-center">
                    <BackHome navigation={navigation} />
                    <Text className="text-white font-bold text-2xl">History</Text>
                    {
                        watchHistory.length > 0
                            ?
                            <TouchableOpacity onPress={() => clearSaved()}>
                                <Text className="text-white text-xs">Remove All</Text>
                            </TouchableOpacity>
                            : null
                    }
                </View>
                {
                    watchHistory.length > 0
                        ?
                        <FlatList
                            data={watchHistory}
                            className="mb-10"
                            scrollEnabled={false}
                            keyExtractor={() => Math.floor(Math.random() * 9999999).toString()}
                            renderItem={anime => (
                                <TouchableOpacity onPress={() => navigation.navigate("Watch", { id: `${anime.item.id}-episode-${anime.item.episode.number}` })} className="mt-5">
                                    <View className="flex flex-row items-center rounded-lg">
                                        <ImageBackground className="flex justify-center items-center" source={{ uri: anime.item.image }} imageStyle={{ borderRadius: 10 }} style={{ width: 150, height: 100, borderRadius: 5, opacity: 0.8 }} >
                                            <MaterialCommunityIcons name="play-circle" size={35} color={"#ffffff"} />
                                        </ImageBackground>
                                        <View>
                                            <Text className="text-white ml-6 font-bold text-base w-1/2">{anime.item.title}</Text>
                                            <Text className="text-white ml-6 text-xs w-1/2 mt-2">Episode {anime.item.episode.number}</Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            )}
                        />
                        :
                        null
                }
            </ScrollView>

            <View className="absolute bottom-0 flex items-center justify-center w-screen">
                <BannerAds />
            </View>
        </View>
    );
}
