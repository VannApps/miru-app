import React from "react";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import "../styles";


export default function Icon({ name, focused }) {

    if (name.toLowerCase() === "search") {
        return (
            <MaterialCommunityIcons name={"magnify"} color={focused ? "#23243B" : "#ffffff"} size={26} />
        )
    }

    if (name.toLowerCase() === "saved") {
        return (
            <MaterialCommunityIcons name={"book"} color={focused ? "#23243B" : "#ffffff"} size={26} />
        )
    }

    return (
        <MaterialCommunityIcons name={name.toLowerCase()} color={focused ? "#23243B" : "#ffffff"} size={26} />
    )
}