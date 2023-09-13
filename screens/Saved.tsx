import React, { useEffect, useState } from "react";
import { Text, View, ScrollView, TouchableOpacity, Image, ImageBackground, FlatList } from "react-native";
import "../styles";
import { getSavedAnime } from "../lib/savedAnime";
import Loading from "../components/Loading";
import BackHome from "../components/BackHome";
import BannerAds from "../components/BannerAds";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface animeData {
    title: string;
    image: string;
    animeId: string;
}

export default function Saved({ navigation }) {
    const [saved, setSaved] = useState<animeData[]>()

    useEffect(() => {
        getSaved()
    }, [])

    async function getSaved() {
        const data = await getSavedAnime()
        setSaved(data)
    }

    if (!saved) {
        return (
            <Loading />
        )
    }

    return (
        <View className="min-h-full">
            <ScrollView>
                <View className="pt-10 px-6 pb-32">
                    <View className="flex flex-row justify-between items-center">
                        <BackHome navigation={navigation} />
                        <Text className="text-white font-bold text-2xl">Saved</Text>
                    </View>
                    {
                        saved.length > 0
                            ?
                            <FlatList
                                data={saved}
                                scrollEnabled={false}
                                keyExtractor={anime => anime.animeId}
                                renderItem={anime => (
                                    <TouchableOpacity onPress={() => navigation.navigate("Info", { id: anime.item.animeId })} className="mt-5">
                                        <View className="flex flex-row items-center rounded-lg">
                                            <ImageBackground className="flex justify-center items-center" source={{ uri: anime.item.image }} imageStyle={{ borderRadius: 10 }} style={{ width: 150, height: 100, borderRadius: 5, opacity: 0.8 }} >
                                                <MaterialCommunityIcons name="play-circle" size={35} color={"#ffffff"} />
                                            </ImageBackground>
                                            <Text className="text-white ml-6 font-bold text-base w-1/2">{anime.item.title}</Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                            :
                            null
                    }
                </View>
            </ScrollView>

            <View className="bottom-0 absolute flex items-center justify-center w-screen">
                <BannerAds />
            </View>
        </View>
    );
}
