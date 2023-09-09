// @ts-nocheck
import * as firebase from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Initialize Firebase
const firebaseConfig = {
    apiKey: "AIzaSyCIjsdE6eLGlcCX10tmUJDlHjMVNij-26s",
    authDomain: "miru-vannapps.firebaseapp.com",
    projectId: "miru-vannapps",
    storageBucket: "miru-vannapps.appspot.com",
    messagingSenderId: "386026321827",
    appId: "1:386026321827:web:5f16855eafd0bfa7fa8c16",
    measurementId: "G-XTEK5KFE6L"
};

const app = firebase.initializeApp(firebaseConfig);
initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});