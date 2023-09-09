import React from 'react'
import '../styles'

import { useState } from 'react'
import { View, Pressable, Dimensions, StyleSheet } from 'react-native'
import Icon from './Icon';

const { width } = Dimensions.get('window')

const Navigator = ({ children, navigation }) => {
    const childArray = React.Children.toArray(children);
    const [isFocused, setFocus] = useState("Home")

    return (
        <View style={styles.mainContainer}>
            {
                childArray.map((child: any, index) => {
                    return (
                        <View key={index} style={styles.mainItemContainer}>
                            <Pressable
                                onPress={() => {
                                    // setFocus(child.props.id)
                                    navigation.navigate(child.props.id)
                                }}
                                style={{ backgroundColor: isFocused === child.props.id ? "#fff" : "#23243B", borderRadius: 100, }}>
                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1, padding: 15 }}>
                                    <Icon name={child.props.id.toLowerCase()} focused={isFocused === child.props.id} />
                                </View>
                            </Pressable>
                        </View>
                    )
                })
            }
        </View>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 25,
        backgroundColor: "#23243B",
        borderRadius: 100,
        marginHorizontal: width * 0.1
    },
    mainItemContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 100,
        borderColor: "#23243B"
    },
})

export default Navigator