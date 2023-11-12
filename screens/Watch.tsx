import React, { useEffect, useRef, useState } from "react";
import { Dimensions, KeyboardAvoidingView, ScrollView, Text, TextInput, TouchableOpacity, View, BackHandler, Platform } from "react-native";
import { Video, ResizeMode } from 'expo-av';
import "../styles";
import Loading from "../components/Loading";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { addToWatchHistory } from "../lib/watchHistory";
import * as ScreenOrientation from 'expo-screen-orientation';
import { fetchWatch } from "../lib/fetchData";
import BannerAds from "../components/BannerAds";
import VideoPlayer from 'expo-video-player'
import { StatusBar, setStatusBarHidden } from 'expo-status-bar'
import { SafeAreaView } from "react-native-safe-area-context";
import { addToLikedAnime, getLikedAnime, removeFromLikedAnime } from "../lib/likedAnime";
import { useKeepAwake } from 'expo-keep-awake';
import Modal from 'react-native-modal';
import { FlatList } from "react-native-gesture-handler";
import { postComment } from "../lib/fetchUser";
import Toast from 'react-native-toast-message';
import AppLovinMAX from 'react-native-applovin-max'
import * as FileSystem from 'expo-file-system';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';

interface videoUri {
    url: string;
    quality: string;
}

interface contentSource {
    url: string;
    quality: string
}

interface data {
    info: info;
    sources: contentSource[];
    likes: number;
    views: number;
    comments: comment[];
}

interface comment {
    id: string;
    date: string;
    content: string;
    user: user;
    edited: boolean;
}

interface user {
    id: string;
    name: string;
}

interface info {
    id: string;
    title: string;
    image: string;
    genres: string[],
    episodes: episode[]
}

interface episode {
    id: string;
    number: number;
}

const interstitialId = "340571338666a7bb"

function truncateText(text, long) {
    const words = text.split(" ");
    if (words.length > long) {
        return words.slice(0, long - 1).join(" ") + " ...";
    }
    return text;
}

function getRelativeTime(isoDate: string) {
    const dateObject: any = new Date(isoDate);
    const currentDate: any = new Date();

    const timeDifferenceInSeconds = Math.floor((currentDate - dateObject) / 1000);

    if (timeDifferenceInSeconds < 60) {
        return 'now';
    } else if (timeDifferenceInSeconds < 3600) {
        const minutes = Math.floor(timeDifferenceInSeconds / 60);
        return `${minutes}m`;
    } else if (timeDifferenceInSeconds < 86400) {
        const hours = Math.floor(timeDifferenceInSeconds / 3600);
        return `${hours}h`;
    } else if (timeDifferenceInSeconds < 604800) {
        const days = Math.floor(timeDifferenceInSeconds / 86400);
        return `${days}d`;
    } else if (timeDifferenceInSeconds >= 604800) {
        const weeks = Math.floor(timeDifferenceInSeconds / 604800);
        return `${weeks}w`;
    }
}

async function schedulePushNotification(title: string, body: string, data: any) {
    await Notifications.scheduleNotificationAsync({
        content: {
            title: title,
            body: body,
            data: data,
        },
        trigger: { seconds: 2 },
    });
}

async function registerForPushNotificationsAsync() {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();

    if (existingStatus !== 'granted') return null

    const token = (await Notifications.getExpoPushTokenAsync()).data

    return token;
}

export default function Watch({ navigation, route }) {
    useKeepAwake();

    const [expoPushToken, setExpoPushToken] = useState('');
    const notificationListener = useRef();
    const responseListener = useRef();

    const [currentId, setCurrentId] = useState()
    const [videoUri, setVideoUri] = useState<videoUri>()
    const [data, setData] = useState<data>()
    const [randomComment, setRandomComment] = useState<comment>()

    const videoRef = useRef(null);
    const { id } = route.params;
    const [loading, setLoading] = useState(false)
    const [inFullscreen, setInFullscreen] = useState(false)
    const [liked, setLiked] = useState(false)
    const [showComment, setShowComment] = useState(false)
    const [comment, setComment] = useState("")
    const scrollRef = useRef()

    const [retryAttempt, setRetryAttempt] = useState(0);
    const [interstialShowed, setInterstialShowed] = useState(false)

    const initializeInterstitialAds = () => {
        AppLovinMAX.addInterstitialLoadedEventListener(() => {
            setRetryAttempt(0)
        });
        AppLovinMAX.addInterstitialLoadFailedEventListener(() => {
            setRetryAttempt(retryAttempt + 1);
            const retryDelay = Math.pow(2, Math.min(6, retryAttempt));

            console.log('Interstitial ad failed to load - retrying in ' + retryDelay + 's');

            setTimeout(function () {
                loadInterstitial();
            }, retryDelay * 1000);
        });
        AppLovinMAX.addInterstitialAdFailedToDisplayEventListener(() => {
            loadInterstitial();
        });
        AppLovinMAX.addInterstitialHiddenEventListener(() => {
            loadInterstitial();
        });

        loadInterstitial();
    }


    const loadInterstitial = () => {
        AppLovinMAX.loadInterstitial(interstitialId);
    }

    useEffect(() => {
        registerForPushNotificationsAsync().then(token => setExpoPushToken(token));
    }, []);

    useEffect(() => {
        initializeInterstitialAds()
    }, []);

    useEffect(() => {
        setCurrentId(id)
        fetchData();
        setInterstialShowed(false)
    }, [id]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            exitFullscreen
        );

        return () => backHandler.remove();
    }, [])

    const exitFullscreen = () => {
        (async () => {
            setStatusBarHidden(false, 'fade')
            setInFullscreen(false)
            await ScreenOrientation.unlockAsync()
        })();

        return false
    }

    async function fetchData() {
        const response = await fetchWatch(id) as data
        setData({
            ...response,
            info: {
                ...response.info,
                episodes: [...response.info.episodes].reverse(),
            },
        });

        setRandomComment(response.comments[Math.floor(Math.random() * response.comments.length)])
        setVideoUri(response.sources[0])

        const likedAnime = await getLikedAnime()
        setLiked(likedAnime.includes(id))
    }

    async function like() {
        if (loading) return

        setLoading(true)

        if (!liked) {
            addToLikedAnime(currentId).then(() => {
                setLiked(true)
                setData((current) => ({ ...current, likes: current.likes + 1 }))
            })
        }

        if (liked) {
            removeFromLikedAnime(currentId).then(() => {
                setLiked(false)
                setData((current) => ({ ...current, likes: current.likes - 1 }))
            })
        }

        setLoading(false)
    }

    async function changeEpisode(id) {
        if (loading) return;

        setLoading(true)

        const response = await fetchWatch(id) as data
        setData({
            ...response,
            info: {
                ...response.info,
                episodes: [...response.info.episodes].reverse(),
            },
        });

        setRandomComment(response.comments[Math.floor(Math.random() * response.comments.length)])
        setVideoUri(response.sources[0])

        const likedAnime = await getLikedAnime()
        setLiked(likedAnime.includes(id))

        setCurrentId(id)

        setInterstialShowed(false)
        setLoading(false)
    }

    async function addComment() {
        if (comment === "" || !comment) return;
        if (loading) return;

        setLoading(true)

        setData({
            ...data,
            comments: [
                ...data.comments,
                {
                    id: "newComment",
                    content: comment,
                    date: new Date().toISOString(),
                    user: {
                        id: "newCommentUser",
                        name: "You"
                    },
                    edited: false
                }
            ]
        });

        Toast.show({
            type: 'info',
            text1: "Comment posted, please wait up to 5 minutes until comment show up",
            position: 'top',
            visibilityTime: 2000,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });

        setComment("")

        await postComment(currentId, comment)

        setLoading(false)
    }

    async function downloadEpisode() {
        // await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory + "testing").catch()

        const downloadResumable = FileSystem.createDownloadResumable(
            'http://techslides.com/demos/sample-videos/small.mp4',
            FileSystem.documentDirectory + 'testing/small.mp4',
            {},
        );

        const { uri } = await downloadResumable.downloadAsync();

        FileSystem.readDirectoryAsync(FileSystem.documentDirectory + 'testing/').then(data => {
            console.log(data)
        })

        // FileSystem.readAsStringAsync(uri, {
        //     encoding: "base64"
        // }).then(data => {
        //     console.log(data)
        // })
    }

    if (!data || !videoUri) {
        return (
            <Loading />
        )
    }

    if (!interstialShowed) {
        (async () => {
            const isInterstitialReady = await AppLovinMAX.isInterstitialReady(interstitialId);
            if (isInterstitialReady) {
                AppLovinMAX.showInterstitial(interstitialId)
                setInterstialShowed(true)
            }
        })()
    }

    return (
        <ScrollView stickyHeaderIndices={[0]}>
            <SafeAreaView>
                <VideoPlayer
                    videoProps={{
                        ref: videoRef,
                        shouldPlay: true,
                        resizeMode: ResizeMode.CONTAIN,
                        source: {
                            uri: videoUri.url,
                        },
                        onLoad: () => addToWatchHistory({ id: data.info.id, title: data.info.title, episode: data.info.episodes.filter(eps => eps.id == currentId)[0], image: data.info.image }),
                    }}
                    fullscreen={{
                        inFullscreen: inFullscreen,
                        enterFullscreen: async () => {
                            setStatusBarHidden(true, 'fade')
                            setInFullscreen(true)
                            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)
                        },
                        exitFullscreen: async () => {
                            setStatusBarHidden(false, 'fade')
                            setInFullscreen(false)
                            await ScreenOrientation.unlockAsync()
                        },
                    }}
                    style={{
                        videoBackgroundColor: 'black',
                        height: inFullscreen ? Dimensions.get('window').width : 230,
                        width: inFullscreen ? Dimensions.get('window').height : Dimensions.get('screen').width,
                    }}
                    slider={{ style: {}, visible: true, maximumTrackTintColor: "#34343b", minimumTrackTintColor: "#ffffff", tapToSeek: true, thumbTintColor: "#ffffff" }}
                    header={
                        <View className="p-2">
                            <View className="flex flex-row justify-center items-center">
                                <TouchableOpacity onPress={async () => [navigation.navigate('Info', { id: data.info.id }), await ScreenOrientation.unlockAsync()]}>
                                    <MaterialCommunityIcons name="arrow-left" color={"#ffffff"} size={25} />
                                </TouchableOpacity>
                                <Text className="text-white ml-5 font-semibold text-lg">{truncateText(data.info.title, 4)}</Text>
                            </View>
                        </View>
                    }
                />
            </SafeAreaView>

            <View className="mt-2">
                <BannerAds />
            </View>

            <View className="px-6 pt-6 pb-20">
                <Text className="text-white font-bold text-lg mt-2">{data.info.title} - Episodes {data.info.episodes.filter(eps => eps.id === currentId)[0].number}</Text>
                <View className="flex flex-row items-center gap-x-5 mt-3">
                    <View className="flex flex-row items-center gap-x-2">
                        <MaterialCommunityIcons name="eye" size={18} color="#ffffff" />
                        <Text className="text-white font-bold">{data.views}</Text>
                    </View>
                    {
                        liked ?
                            <TouchableOpacity onPress={() => like()} className="flex flex-row items-center gap-x-2">
                                <MaterialCommunityIcons name="thumb-up" size={18} color={"#ffffff"} />
                                <Text className="text-white font-bold">{data.likes}</Text>
                            </TouchableOpacity>
                            :
                            <TouchableOpacity onPress={() => like()} className="flex flex-row items-center gap-x-2">
                                <MaterialCommunityIcons name="thumb-up-outline" size={18} color={"#ffffff"} />
                                <Text className="text-white font-bold">{data.likes}</Text>
                            </TouchableOpacity>
                    }
                </View>
                <ScrollView showsHorizontalScrollIndicator={false} horizontal className="mt-6">
                    <FlatList
                        data={data.sources}
                        keyExtractor={graph => graph.quality}
                        horizontal
                        scrollEnabled={false}
                        renderItem={graph => (
                            <TouchableOpacity style={{ marginLeft: graph.index === 0 ? 0 : 12 }} onPress={() => setVideoUri(graph.item)}>
                                <View className={`${videoUri.quality === graph.item.quality ? "bg-[#6B53FE]" : "bg-[#34343b]"} py-1 px-2 rounded-lg flex justify-center items-center`}>
                                    <Text className="text-white text-base">{graph.item.quality}</Text>
                                </View>
                            </TouchableOpacity>
                        )}

                    />
                </ScrollView>

                <TouchableOpacity onPress={() => downloadEpisode()} className="w-full py-2 bg-[#6B53FE] mt-6 rounded-md">
                    <Text className="text-center font-bold text-white">Download</Text>
                </TouchableOpacity>

                <View className="mt-6">
                    <Text className="text-white text-lg font-bold">Comments - {data.comments.length}</Text>
                    <TouchableOpacity onPress={() => setShowComment(true)} className="bg-[#34343b] rounded-lg px-4 py-3 flex mt-2">
                        {
                            randomComment ?
                                (
                                    <View>
                                        <Text className="text-white font-bold text-base">{randomComment.user.name} <Text className="text-xs text-white/50">{getRelativeTime(randomComment.date)} {randomComment.edited ? "(Edited)" : null}</Text></Text>
                                        <Text className="text-white mt-0.5 text-sm">{truncateText(randomComment.content, 20)}</Text>
                                    </View>
                                )
                                : (
                                    <View className="px-6 rounded-lg flex flex-row items-center justify-between">
                                        <Text className="text-[#ffffff59] text-base rounded-xl w-4/5 font-bold">
                                            Add comment
                                        </Text>
                                    </View>
                                )
                        }

                    </TouchableOpacity>
                </View>

                <Modal style={{ margin: 0, justifyContent: "flex-end" }} propagateSwipe scrollOffsetMax={100} isVisible={showComment} hideModalContentWhileAnimating onBackdropPress={() => setShowComment(false)} swipeDirection={["down"]} onSwipeComplete={() => setShowComment(false)}>
                    <View className="bg-[#161617] rounded-t-3xl h-3/4 px-6">
                        <View className="justify-center items-center mt-4">
                            <View className="bg-white/70 w-1/4 h-2 rounded-3xl"></View>
                        </View>

                        <Text className="text-white text-lg font-bold mt-6">Comments - {data.comments.length}</Text>

                        <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} className="grid gap-4 mt-2 mb-2">
                            {
                                data.comments.length > 0 ?
                                    <FlatList
                                        scrollEnabled={false}
                                        data={data.comments}
                                        keyExtractor={comment => comment.id}
                                        renderItem={comment => (
                                            <View className="bg-[#34343b] rounded-lg px-4 py-3 mt-2 flex">
                                                <Text className="text-white font-bold text-base">{comment.item.user.name} <Text className="text-xs text-white/50">{getRelativeTime(comment.item.date)} {comment.item.edited ? "(Edited)" : null}</Text></Text>
                                                <Text className="text-white mt-0.5 text-sm">{comment.item.content}</Text>
                                            </View>
                                        )}
                                    />
                                    : null
                            }
                        </ScrollView>

                        <KeyboardAvoidingView className="bg-[#34343b] px-6 py-1 rounded-lg mb-4 flex flex-row items-center justify-between">
                            <TextInput value={comment} onChangeText={(text) => setComment(text)} placeholderTextColor="#ffffff59" placeholder="Add or edit comment" className="text-white text-base py-1 rounded-xl w-4/5 font-bold" />
                            <TouchableOpacity onPress={() => addComment()}>
                                <MaterialCommunityIcons name="send" size={18} color="#ffffff59" />
                            </TouchableOpacity>
                        </KeyboardAvoidingView>
                    </View>
                </Modal>

                <Text className="mt-8 text-xl text-white font-semibold">Episodes</Text>
                <View className="">
                    <FlatList
                        data={data.info.episodes}
                        keyExtractor={eps => eps.id}
                        scrollEnabled={false}
                        renderItem={eps => (
                            <TouchableOpacity onPress={() => changeEpisode(eps.item.id)}>
                                <View className={`${eps.item.id == currentId ? "bg-[#6B53FE]" : "bg-[#34343b]"} px-6 py-4 mt-5 rounded-lg`}>
                                    <Text className="text-white text-base font-semibold text-center">Episode {eps.item.number}</Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </View>
            <StatusBar backgroundColor="#161617" />
        </ScrollView>
    );
}
