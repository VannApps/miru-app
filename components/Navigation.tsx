import React from "react";
import Navigator from "./Navigator";
import { View } from "react-native"

export default function Navigation({ navigation }) {
    return (
        <Navigator navigation={navigation}>
            <View id="Home"></View>
            <View id="Search"></View>
            <View id="Saved"></View>
            <View id="History"></View>
            <View id="Account"></View>
        </Navigator>
    )
}