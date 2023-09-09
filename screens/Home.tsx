import React, { useEffect, useState } from "react";
import { Image, Text, View, ScrollView, TouchableOpacity, ImageBackground, RefreshControl, Pressable } from "react-native";
import "../styles";
import Loading from "../components/Loading";
import Navigation from "../components/Navigation";
import { LinearGradient } from 'expo-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Modal from 'react-native-modal';

import { fetchRecentEpisodes, fetchTopAiring, fetchTopEpisodes } from "../lib/fetchData";
import { getUserData } from "../lib/fetchUser";
import { StatusBar } from "expo-status-bar";
import { FlatList } from "react-native";
import BannerAds from "../components/BannerAds";

interface animeData {
    id: string;
    title: string;
    image: string;
    genres: string[];
    episodeNumber: number;
    views: number;
}

interface user {
    name: string;
    email: string;
}

export default function Home({ navigation }) {
    const [newEpisodes, setNewEpisodes] = useState<animeData[]>()
    const [topAiring, setTopAiring] = useState<animeData[]>()
    const [topEpisodes, setTopEpisodes] = useState<animeData[]>()
    const [userData, setUserData] = useState<user>()
    const [greeting, setGreeting] = useState("")
    const [refreshing, setRefreshing] = useState(false);
    const [showNews, setShowNews] = useState(true)

    useEffect(() => {
        fetchData()
        getUser();

        const today = new Date()
        const curHr = today.getHours()

        if (curHr < 12) {
            setGreeting('Good Morning')
        } else if (curHr < 18) {
            setGreeting('Good Afternoon')
        } else {
            setGreeting('Good Evening')
        }
    }, []);

    async function fetchData() {
        const responseRecentEpisodes = await fetchRecentEpisodes()
        const responseTopAiring = await fetchTopAiring()
        const responseTopEpisodes = await fetchTopEpisodes()

        setNewEpisodes(responseRecentEpisodes)
        setTopAiring(responseTopAiring)
        setTopEpisodes(responseTopEpisodes)
    }

    async function getUser() {
        const response = await getUserData()

        setUserData(response)
    }

    function truncateText(text) {
        const words = text.split(" ");
        if (words.length > 8) {
            return words.slice(0, 8).join(" ") + " ...";
        }
        return text;
    }

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        fetchData()
        setRefreshing(false);
    }, []);


    if (!newEpisodes || !topAiring || !topEpisodes) {
        return (
            <Loading />
        )
    }

    return (
        <>
            <Modal style={{ justifyContent: "center", alignItems: "center" }} propagateSwipe isVisible={showNews} hideModalContentWhileAnimating onBackdropPress={() => setShowNews(false)} swipeDirection={["down"]} onSwipeComplete={() => setShowNews(false)}>
                <View className="bg-[#3d289a] rounded-3xl h-auto p-6 w-full">
                    <View className="flex-row items-center justify-between">
                        <Text className="text-white font-bold text-2xl">Announcement</Text>
                        <Pressable onPress={() => setShowNews(false)}>
                            <MaterialCommunityIcons name="close" size={24} color="white" />
                        </Pressable>
                    </View>
                    <Text className="text-white text-base mt-2">We are currently rebranding from <Text className="font-bold text-[#ffa1a1]">AniWatch</Text> to <Text className="font-bold text-[#ffa1a1]">Miru</Text></Text>

                    <Text className="text-white text-xl font-bold mt-10">Why we are rebranding?</Text>
                    <Text className="text-white text-base mt-2">Google suspect us for using another Brand or Image for our app logo or name, so we rebranding to new app name and logo</Text>

                    <Text className="text-white text-xl font-bold mt-10">Do we need uninstall current app?</Text>
                    <Text className="text-white text-base mt-2">No, you can use current app, we can update the app from playstore and add new feature or more, while you use this app it will automatically update, stay tune until we announce more information</Text>

                    <Text className="text-white text-base mt-2">Having more question?, you can email us to <Text className="font-bold">me@vannapps.com</Text></Text>

                    <Text className="text-white font-bold mt-10">- VannApps</Text>
                    <Text className="text-white/50 font-bold mt-10 text-center">Click outer box or swipe down to close this menu</Text>
                </View>
            </Modal>

            <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
                <ImageBackground source={{ uri: topEpisodes[0].image }} className="h-[430] pt-10 px-6" imageStyle={{ opacity: 0.8 }}>
                    <LinearGradient
                        colors={['transparent', '#23243B']}
                        style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
                    />
                    <View className="flex flex-row items-center justify-between">
                        <Text style={{ fontFamily: 'Belanosima-Regular' }} className="text-white text-3xl font-semibold">{greeting + " " + userData.name.split(" ")[0]}</Text>
                    </View>

                    <View className="absolute bottom-0 px-6 pb-10">
                        <Text className="text-white text-xl font-bold">{truncateText(topEpisodes[0].title)}</Text>
                        <Text className="text-white text-xs mt-2">{truncateText(topEpisodes[0].genres.join(", "))}</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Info', { id: topEpisodes[0].id })} className="mt-6 bg-[#8184da] w-36 rounded-full px-4 py-3 flex flex-row items-center justify-center">
                            <MaterialCommunityIcons name="play-circle" size={23} color={"#ffffff"} />
                            <Text className="text-center ml-2 text-white font-bold text-lg">Watch</Text>
                        </TouchableOpacity>
                    </View>
                </ImageBackground>
                <View className="pt-4 pb-32">

                    {/* Top Hits */}
                    <View className="mt-10">
                        <Text style={{ fontFamily: 'Righteous-Regular' }} className="text-white text-xl mb-4 px-6 font-bold">Top Hits Animes</Text>
                        <ScrollView bounces={false} showsHorizontalScrollIndicator={false}>
                            <FlatList
                                horizontal
                                data={topAiring}
                                keyExtractor={val => val.id}
                                renderItem={val => (
                                    <View style={{ width: 150, marginLeft: val.item.id === topAiring[0].id ? 24 : 0, marginRight: 24 }}>
                                        <TouchableOpacity onPress={() => navigation.navigate('Info', { id: val.item.id })}>
                                            <Image className="rounded-xl mr-3" source={{ uri: val.item.image }} style={{ width: 150, height: 230 }} />
                                            <Text className="text-white text-sm mt-2 font-bold">{truncateText(val.item.title)}</Text>
                                            <Text className="text-white/80 text-xs mt-1 font-light">{val.item.genres.join(", ")}</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            />
                        </ScrollView>
                    </View>

                    {/* New episode releases */}
                    <View className="mt-6">
                        <Text style={{ fontFamily: 'Righteous-Regular' }} className="text-white mb-4 text-xl px-6 font-bold">New Releases</Text>
                        <ScrollView bounces={false} showsHorizontalScrollIndicator={false}>
                            <FlatList
                                horizontal
                                data={newEpisodes}
                                keyExtractor={val => val.id}
                                renderItem={val => (
                                    <View style={{ width: 150, marginLeft: val.index === 0 ? 24 : 0, marginRight: 24 }}>
                                        <TouchableOpacity onPress={() => navigation.navigate('Info', { id: val.item.id })}>
                                            <ImageBackground className="rounded-xl mr-3" imageStyle={{ borderRadius: 12 }} source={{ uri: val.item.image }} style={{ width: 150, height: 230 }}>
                                                <LinearGradient
                                                    colors={['transparent', 'rgba(0,0,0,0.7)']}
                                                    style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0, borderRadius: 12 }}
                                                />
                                                <Text className="absolute bottom-0 text-white w-3/4 p-2">Episode {val.item.episodeNumber}</Text>
                                            </ImageBackground>
                                            <Text className="text-white text-sm mt-2 font-bold">{truncateText(val.item.title)}</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            />
                        </ScrollView>
                    </View>

                    {/* Top Episodes  */}
                    <View className="mt-10">
                        <Text style={{ fontFamily: 'Righteous-Regular' }} className="text-white text-xl mb-4 px-6 font-bold">Most Popular Episodes</Text>
                        <ScrollView bounces={false} showsHorizontalScrollIndicator={false}>
                            <FlatList
                                horizontal
                                data={topEpisodes}
                                keyExtractor={val => `${val.id}-${val.episodeNumber}`}
                                renderItem={val => (
                                    <View key={Math.floor(Math.random() * 9999999)} style={{ width: 150, marginLeft: val.index === 0 ? 24 : 0, marginRight: 24 }}>
                                        <TouchableOpacity onPress={() => navigation.navigate('Info', { id: val.item.id })}>
                                            <ImageBackground className="rounded-xl mr-3" source={{ uri: val.item.image }} imageStyle={{ borderRadius: 12 }} style={{ width: 150, height: 230 }}>
                                                <LinearGradient
                                                    colors={['transparent', 'rgba(0,0,0,0.7)']}
                                                    style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0, borderRadius: 12 }}
                                                />
                                                <View className="absolute bottom-0 w-full p-2 flex flex-row justify-between">
                                                    <Text className="text-white text-xs">Episode {val.item.episodeNumber}</Text>
                                                    <View className="flex flex-row items-center justify-center">
                                                        <MaterialCommunityIcons name="eye" size={12} color={"#ffffff"} />
                                                        <Text className="text-white text-xs"> {val.item.views}</Text>
                                                    </View>
                                                </View>
                                            </ImageBackground>
                                            <Text className="text-white text-sm mt-2 font-bold">{truncateText(val.item.title)}</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            />
                        </ScrollView>
                    </View>
                    <View className="mt-10">
                        <BannerAds adId={"home"} />
                    </View>
                </View>
            </ScrollView>
            <StatusBar style="light" />
            <Navigation navigation={navigation} />
        </>
    );
}
