import React from 'react';
import AppLovinMAX from 'react-native-applovin-max'
import { View } from 'react-native';

export default function BannerAds() {
    return (
        <View className='w-full flex items-center justify-center'>
            <AppLovinMAX.AdView adUnitId={"4da650aad95d4bf2"}
                adFormat={AppLovinMAX.AdFormat.BANNER}
            />
        </View>
    )
}
