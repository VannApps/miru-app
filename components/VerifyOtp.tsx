import React, { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { registerUser, requestOtp } from "../lib/fetchUser";
import Toast from "react-native-toast-message";
import { StackActions } from '@react-navigation/native';

export default function VerifyOtp({ navigation, username, email, password }) {
    const [OTP, setOtp] = useState("")
    const [loading, setLoading] = useState(false)
    const [remainingTime, setRemainingTime] = useState(60);

    useEffect(() => {
        if (remainingTime > 0) {
            const timer = setTimeout(() => {
                setRemainingTime((time) => time - 1);
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [remainingTime]);

    const otpInputs = [];

    const handleOTPChange = (text, index) => {
        // Update the OTP value at the specific index
        const newOTP = OTP.split('');
        newOTP[index] = text;
        setOtp(newOTP.join(''));

        // Move focus to the next input block
        if (text !== '' && index < 3) {
            otpInputs[index + 1].focus();
        }
    };

    async function getOtp() {
        if (remainingTime !== 0) return
        if (loading) return
        setLoading(true)

        const data = await requestOtp(username, email, password)

        if (data.error) {
            Toast.show({
                type: 'error',
                text1: data.error,
                position: 'top',
                visibilityTime: 5000,
                autoHide: true,
                onPress() {
                    Toast.hide()
                },
            });

            setLoading(false)

            return
        }

        Toast.show({
            type: 'info',
            text1: `Otp Sent to ${email}`,
            position: 'top',
            visibilityTime: 5000,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });

        setRemainingTime(60);
        setLoading(false)
    }

    async function register() {
        if (loading) return
        setLoading(true)

        const data = await registerUser(username, email, password, OTP)

        if (data.error) {
            Toast.show({
                type: 'error',
                text1: data.error,
                position: 'top',
                visibilityTime: 5000,
                autoHide: true,
                onPress() {
                    Toast.hide()
                },
            });

            setLoading(false)

            return
        }

        Toast.show({
            type: 'info',
            text1: `Logged in as ${data.data.name}`,
            position: 'top',
            visibilityTime: 5000,
            autoHide: true,
            onPress() {
                Toast.hide()
            },
        });

        navigation.dispatch(StackActions.replace('Home'));

        setLoading(false)
    }

    return (
        <View className="absolute bg-[#191932] min-h-screen w-screen">
            <View className="flex pt-10 pb-32 justify-center flex-1 items-center px-10">
                <View>
                    <View className="flex items-center">
                        <Text style={{ fontFamily: 'SlacksideOne-Regular' }} className="text-white text-5xl">Miru</Text>
                    </View>

                    <Text className="text-white font-bold text-2xl mt-10">OTP Verification</Text>
                    <View className="flex flex-row justify-center items-center mt-6 gap-x-[5]">
                        {Array.from({ length: 4 }, (_, index) => (
                            <TextInput
                                key={index}
                                className="border-[#3b3c63] border-4 rounded-md w-14 h-14 mx-[5] text-center text-lg text-white font-bold"
                                value={OTP[index]}
                                onChangeText={(text) => handleOTPChange(text, index)}
                                keyboardType="numeric"
                                maxLength={1}
                                ref={(input) => otpInputs[index] = input}
                                autoFocus={index === 0}
                            />
                        ))}
                    </View>

                    {remainingTime > 0
                        ?
                        <Text className="text-blue-400 font-bold text-sm mt-2">Resend OTP in {remainingTime}s</Text>
                        :
                        (<TouchableOpacity onPress={() => getOtp()}>
                            <Text className="text-blue-400 font-bold text-sm mt-2">Resend OTP</Text>
                        </TouchableOpacity>)}

                    <TouchableOpacity onPress={() => register()} className="mt-10">
                        <View className="bg-white px-4 py-2 rounded-lg">
                            <Text className="text-[#3b3c63] font-bold text-xl text-center">Continue</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}