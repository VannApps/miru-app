import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import * as auth from 'firebase/auth'
import config from "../config.json"

const dataKey = "Account_data"

export async function postComment(animeId: string, comment: string): Promise<void> {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.post(`${config["API_BASE_URL"]}/user/comment/${animeId}`, {
            comment: comment
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                Authorization: "Bearer " + token
            }
        })
    } catch (error) {
        console.log(error)
    }
}

export async function getUserData() {
    const token = await auth.getIdToken(auth.getAuth().currentUser);

    try {
        const response = await axios.get(`${config["API_BASE_URL"]}/user`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });
        return response.data;
    } catch (error) {
        await new Promise((resolve) => setTimeout(resolve, 10000)); // Wait for 10 seconds
        return getUserData(); // Retry the request
    }
}

export async function logoutUser() {
    await SecureStore.deleteItemAsync(dataKey)
}