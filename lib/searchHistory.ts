import AsyncStorage from '@react-native-async-storage/async-storage';

const key = "Search_history"

export async function addToSearchHistory(value) {
    try {
        const existingData = await AsyncStorage.getItem(key);
        const dataArray = existingData ? JSON.parse(existingData) : [];
        const filteredArray = dataArray.filter(item => item.id !== value.id);
        filteredArray.push(value);
        const updatedData = JSON.stringify(filteredArray);
        await AsyncStorage.setItem(key, updatedData);
    } catch (error) {
        console.log(error)
    }
}

export async function getSearchHistory() {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data).reverse() : [];
}

export async function clearSearchHistory() {
    await AsyncStorage.removeItem(key)
}