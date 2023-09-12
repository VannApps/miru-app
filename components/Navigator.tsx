import React from 'react'
import '../styles'

import { useState } from 'react'
import { View, Pressable, Dimensions, StyleSheet, Text } from 'react-native'
import Icon from './Icon';

import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window')

const Navigator = ({ children, navigation }) => {
    const childArray = React.Children.toArray(children);
    const [isFocused, setFocus] = useState("Home")

    return (
        <View className="w-screen absolute h-24 bottom-0 items-center justify-between flex-row px-6 py-1 bg-[#161617] rounded-t-lg">
            {childArray.map((child: any, index) => {
                const onPress = () => {
                    navigation.navigate(child.props.id)
                };

                return (
                    <Pressable key={child.props.id} onPress={() => onPress()} className="flex-col justify-center items-center">
                        <Icon name={child.props.id.toLowerCase()} focused={isFocused === child.props.id} />
                        <Text className={`${(isFocused === child.props.id) ? "text-[#6B53FE]" : "text-white/70"} font-bold text-center text-xs`}>{child.props.id}</Text>
                    </Pressable>
                );
            })}
        </View>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 25,
        backgroundColor: "#34343b",
        borderRadius: 100,
        marginHorizontal: width * 0.1
    },
    mainItemContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 100,
        borderColor: "#34343b"
    },
})

export default Navigator