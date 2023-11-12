import React, { useEffect, useState } from "react";
import { Image, ImageBackground, Text, View, ToastAndroid, RefreshControl, FlatList } from "react-native";
import "../styles";
import Loading from "../components/Loading";
import { ScrollView, TextInput, TouchableOpacity } from "react-native-gesture-handler";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { addToSavedAnime, getSavedAnime, removeFromSavedAnime } from "../lib/savedAnime";
import Toast from 'react-native-toast-message';
import BackHome from "../components/BackHome";
import { fetchInfo, fetchSearch } from "../lib/fetchData";
import BannerAds from "../components/BannerAds";
import { LinearGradient } from "expo-linear-gradient";
import InputField from "../components/InputField";

interface animeData {
    title: string;
    image: string;
    genres: string[];
    status: string;
    type: string;
    description: string;
    episodes: episodes[];
    id: string;
}

interface episodes {
    id: string;
    number: number;
}

export default function Info({ navigation, route }) {
    const [data, setData] = useState<animeData>()
    const [episodes, setEpisodes] = useState<episodes[]>()
    const [saved, setSaved] = useState(false)
    const [refreshing, setRefreshing] = useState(false);
    const { id, title } = route.params;

    useEffect(() => {
        fetchData();
    }, []);

    async function fetchData() {
        fetchInfo(id).then(data => {
            setData(data)
            setEpisodes(data.episodes.reverse())
            checkSaved(data.title)
        }).catch(() => {
            fetchSearch(title).then(res => {
                fetchInfo(res[0].id).then(data => {
                    setData(data)
                    setEpisodes(data.episodes.reverse())
                    checkSaved(data.title)
                })
            })
        })
    }

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        fetchData()
        setRefreshing(false)
    }, []);


    function toast(text) {
        Toast.show({
            type: 'info',
            text1: text,
            position: 'top',
            visibilityTime: 1500,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });
    }


    function handleSave(data) {
        if (saved) {
            toast("Removed")
            removeFromSavedAnime(data)
            setSaved(false)
        } else {
            toast("Saved")
            addToSavedAnime(data)
            setSaved(true)
        }
    }

    async function checkSaved(name) {
        const data: animeData[] = await getSavedAnime()
        const check = data.some(item => item.title === name)

        setSaved(check)
    }

    function filterEpisodes(episode) {
        if (!episode) return setEpisodes(data.episodes)

        setEpisodes(data.episodes.filter(eps => eps.number == episode))
    }

    if (!data || !episodes) {
        return (
            <Loading />
        )
    }

    return (
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
            <ImageBackground className="px-6 pt-10 pb-10" source={{ uri: data.image }} style={{}} imageStyle={{ opacity: 0.3 }}>
                <LinearGradient
                    colors={['transparent', '#1e1e21']}
                    style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
                />
                <View className="flex flex-row justify-between items-center">
                    <BackHome navigation={navigation} />
                    <TouchableOpacity onPress={() => handleSave(data)}>
                        <MaterialCommunityIcons name="bookmark" color={saved ? "#8184da" : "#ffffff"} size={30} />
                    </TouchableOpacity>
                </View>

                <View className="flex flex-row gap-4 mt-3" style={{ maxWidth: "70%" }}>
                    <Image className="rounded-xl aspect-[2/3]" source={{ uri: data.image }} style={{ width: undefined, height: 180 }} />
                    <View className="pt-3">
                        <Text className="text-white text-lg font-semibold">{data.title}</Text>
                        <Text className="text-white font-light pt-1">{data.status} - {data.type}</Text>
                    </View>
                </View>

                <Text className="text-white font-light mt-2"><Text className="font-bold">Genres:</Text> {data.genres.join(", ")}</Text>
                <Text className="text-white font-bold text-base mt-3">Description</Text>
                <Text className="text-white text-xs mt-2">{data.description}</Text>
            </ImageBackground>

            <BannerAds />

            <View className="px-6 pb-12">
                <View className="mt-6 flex-row justify-between">
                    <Text className="text-white text-2xl font-bold">Episodes</Text>
                    <TextInput
                        className="text-white text-base rounded-xl font-bold text-right"
                        placeholder="Filter Episodes"
                        placeholderTextColor="#ffffff59"
                        onChangeText={(input) => filterEpisodes(input)}
                        numberOfLines={1}
                        inputMode="numeric"
                    />
                </View>
                <FlatList
                    data={episodes}
                    scrollEnabled={false}
                    keyExtractor={eps => eps.id}
                    renderItem={eps => (
                        <TouchableOpacity key={eps.item.id} onPress={() => navigation.navigate('Watch', { id: `${data.id}-episode-${eps.item.number}` })}>
                            <View className="bg-[#34343b] px-6 py-4 mt-5 rounded-lg">
                                <Text className="text-white text-base font-semibold text-center">Episode {eps.item.number}</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </ScrollView>
    );
}
