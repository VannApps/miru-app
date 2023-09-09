import React from "react";
import { Text, TextInput, View, KeyboardAvoidingView } from "react-native";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

interface TextInputProps {
    title: string;
    placeHolder: string;
    value: string;
    onChange: (text: string) => void;
    secureTextEntry: boolean;
    icon: string
}

export default function InputField({ title, placeHolder, value, onChange, secureTextEntry, icon }: TextInputProps) {
    const handleInputChange = (text: string) => {
        onChange(text);
    };

    return (
        <KeyboardAvoidingView className="mt-10">
            <Text className="text-white text-base font-bold">{title}</Text>
            <View className="flex-row items-center justify-between border-b-2 border-white/40 pb-2 mt-3">
                <TextInput
                    className="text-white text-xl font-bold w-full"
                    placeholder={placeHolder}
                    placeholderTextColor="#F4F5FB60"
                    value={value}
                    onChangeText={handleInputChange}
                    secureTextEntry={secureTextEntry}
                />
                <View className="absolute right-0">
                    <FontAwesome5 name={icon} solid color={"#f4f5fb60"} size={20} />
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}