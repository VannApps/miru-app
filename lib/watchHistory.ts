import AsyncStorage from '@react-native-async-storage/async-storage';

const key = "Watch_history"

export async function addToWatchHistory(value) {
    try {
        const existingData = await AsyncStorage.getItem(key);
        const dataArray = existingData ? JSON.parse(existingData) : [];
        const filteredArray = dataArray.filter(item => item.episode.id !== value.episode.id);
        filteredArray.push(value);
        const updatedData = JSON.stringify(filteredArray);
        await AsyncStorage.setItem(key, updatedData);
    } catch (error) {
        console.log(error)
    }
}

export async function removeFromWatchHistory(value) {
    try {
        const existingData = await AsyncStorage.getItem(key);
        const dataArray = existingData ? JSON.parse(existingData) : [];
        const filteredArray = dataArray.filter(item => item.episode[0].id !== value.episode[0].id);
        const updatedData = JSON.stringify(filteredArray);
        await AsyncStorage.setItem(key, updatedData);
    } catch (error) {
        console.log(error)
    }
}

export async function getWatchHistory() {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data).reverse() : [];
}

export async function clearWatchHistory() {
    await AsyncStorage.removeItem(key)
}