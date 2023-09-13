import React, { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View, ScrollView, Image, ImageBackground } from "react-native";
import "../styles";
import { addToSearchHistory, clearSearchHistory, getSearchHistory } from "../lib/searchHistory";
import Loading from "../components/Loading";
import Toast from "react-native-toast-message";
import BackHome from "../components/BackHome";
import { fetchSearch } from "../lib/fetchData";
import BannerAds from "../components/BannerAds";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { FlatList } from "react-native-gesture-handler";

interface result {
    id: string;
    title: string;
    image: string;
}

export default function Search({ navigation }) {
    const [text, setText] = useState("");
    const [result, setResult] = useState<result[]>();
    const [searchHistory, setSearchHistory] = useState<result[]>();

    useEffect(() => {
        getHistory()
    }, [])

    useEffect(() => {
        if (text) {
            const delaySearchAPI = setTimeout(() => {
                search(text)
            }, 1000);

            return () => {
                clearTimeout(delaySearchAPI);
            };
        }
    }, [text])

    async function handleChangeText(inputText) {
        setText(inputText);
        if (inputText.trim() === "") return setResult(null)
    }

    async function getHistory() {
        const history = await getSearchHistory()
        setSearchHistory(history)
    }

    async function setHistory(data) {
        await addToSearchHistory(data)
    }

    function handleResult(data) {
        setHistory(data)
        navigation.navigate("Info", { id: data.id })
    }

    function clearHistory() {
        Toast.show({
            type: 'info',
            text1: 'History Cleared',
            position: 'top',
            visibilityTime: 3000,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });
        clearSearchHistory()
    }

    async function search(id) {
        const response = await fetchSearch(id)
        setResult(response)
    }

    if (!searchHistory) {
        return (
            <Loading />
        )
    }

    return (
        <View className="pt-10 pb-12 px-6 min-h-full">
            <View className="flex flex-row justify-between items-center">
                <BackHome navigation={navigation} />
                <TextInput
                    className="text-white text-base bg-[#34343b] px-6 py-1 rounded-xl w-4/5 font-bold"
                    placeholder="Search"
                    placeholderTextColor="#ffffff59"
                    value={text}
                    onChangeText={handleChangeText}
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} className="mt-6">
                {
                    result ?
                        result.length > 0 ?
                            <FlatList
                                data={result}
                                scrollEnabled={false}
                                keyExtractor={anime => anime.id}
                                renderItem={anime => (
                                    <TouchableOpacity onPress={() => handleResult(anime.item)} className="mt-5">
                                        <View className="flex flex-row items-center rounded-lg">
                                            <ImageBackground className="flex justify-center items-center" source={{ uri: anime.item.image }} imageStyle={{ borderRadius: 10 }} style={{ width: 150, height: 100, borderRadius: 5, opacity: 0.8 }} >
                                                <MaterialCommunityIcons name="play-circle" size={35} color={"#ffffff"} />
                                            </ImageBackground>
                                            <Text className="text-white ml-6 font-bold text-base w-1/2">{anime.item.title}</Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                                className="mb-10"
                            />
                            :
                            <View className="justify-center items-center">
                                <Text className="text-white font-bold text-xl mt-6">No result found</Text>
                            </View>
                        : null
                }

                {
                    searchHistory && !result ?
                        <View className="flex flex-row justify-between items-center mt-4">
                            <Text className=" text-white font-bold text-xl">History</Text>
                            {
                                searchHistory.length > 0
                                    ?
                                    <TouchableOpacity onPress={() => clearHistory()}>
                                        <Text className="text-white text-xs">Clear History</Text>
                                    </TouchableOpacity>
                                    : null
                            }
                        </View>
                        : null
                }
                {
                    searchHistory && !result
                        ?
                        <FlatList
                            data={searchHistory}
                            keyExtractor={anime => anime.id}
                            scrollEnabled={false}
                            renderItem={anime => (
                                <TouchableOpacity onPress={() => navigation.navigate("Info", { id: anime.item.id })} className="mt-5">
                                    <View className="flex flex-row items-center rounded-lg">
                                        <ImageBackground className="flex justify-center items-center" source={{ uri: anime.item.image }} imageStyle={{ borderRadius: 10 }} style={{ width: 150, height: 100, borderRadius: 5, opacity: 0.8 }} >
                                            <MaterialCommunityIcons name="play-circle" size={35} color={"#ffffff"} />
                                        </ImageBackground>
                                        <Text className="text-white ml-6 font-bold text-base w-1/2">{anime.item.title}</Text>
                                    </View>
                                </TouchableOpacity>
                            )}
                        />
                        : null
                }
            </ScrollView>

            <View className="absolute bottom-0 flex items-center justify-center w-screen">
                <BannerAds />
            </View>
        </View>
    );
}
