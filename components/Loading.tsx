import React, { useEffect, useState } from "react";
import { Image, Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";

export default function Loading() {
    const [text, setText] = useState("")

    useEffect(() => {
        const textRandom = [
            "Summoning power...",
            "Charging chakra...",
            "Epic journey awaits...",
            "Bankai unleashed...",
            "Super Saiyan loading...",
            "Sharingan activated...",
            "One Piece adventure...",
            "Titan-sized loading...",
            "Shinigami speed...",
            "Embracing the Nen...",
            "Preparing the Rasengan...",
            "Fullmetal loading...",
            "Fairy Tail magic...",
            "Digivolving...",
            "Hunter Exam countdown...",
            "Bleach cleanse...",
            "Ghost in the Shell interface...",
            "Joining the Survey Corps...",
            "Inuyasha awaits...",
            "Naruto run...",
            "Yu-Gi-Oh! duel...",
            "Finding the Dragon Balls...",
            "Duel Disk activated...",
            "Alchemist transmutation...",
            "Gundam launch sequence...",
            "Zanpakuto release...",
            "Sailor Moon transformation...",
            "Evangelion sync ratio...",
            "Dragon Ball Fusion dance...",
            "Berserk rage mode...",
            "Steins;Gate time leap...",
            "Hokage's wisdom...",
            "Spiral Power surging...",
            "Attack on Titan descent...",
            "JoJo's Bizarre Adventure pose...",
            "Over 9000 power level...",
            "Powering up with the Phoenix Force...",
        ]

        setText(textRandom[Math.floor(Math.random() * textRandom.length)])
    }, [])


    return (
        <View className="flex justify-center items-center h-screen">
            <View>
                <ActivityIndicator size="large" color="#ffffff" />
                <Text style={{ fontFamily: 'Ysabeauinfant' }} className="text-white text-2xl mt-6 mx-6 text-center">{text}</Text>
            </View>
        </View >
    )
}