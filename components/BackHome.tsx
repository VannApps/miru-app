import React from "react";
import { TouchableOpacity } from "react-native";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function BackHome({ navigation }) {
    return (
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <MaterialCommunityIcons name="arrow-left" color={"#ffffff"} size={30} />
        </TouchableOpacity>
    )
}