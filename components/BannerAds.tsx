import React from 'react';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

export const adId = {
    home: 'ca-app-pub-9042235887207452/2803784080',
    info: 'ca-app-pub-9042235887207452/8375728862',
    watch: 'ca-app-pub-9042235887207452/9177620746',
    search: 'ca-app-pub-9042235887207452/9177620746',
    saved: 'ca-app-pub-9042235887207452/5861192266',
    history: 'ca-app-pub-9042235887207452/3123402188'
}

type AdIdKeys = keyof typeof adId;

export default function BannerAds({ adId }: { adId: AdIdKeys }) {
    return (
        <BannerAd
            unitId={__DEV__ ? TestIds.BANNER : "ca-app-pub-9042235887207452/3290272770"}
            size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
            requestOptions={{
                requestNonPersonalizedAdsOnly: true,
            }}
        />
    )
}
