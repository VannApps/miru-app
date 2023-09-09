import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const baseUrl = "https://aniwatch.vannapps.com/api/"

const dataKey = "Account_data"

export async function requestOtp(username, email, password) {
    try {
        const response = await axios.post(`${baseUrl}user/register/`, {
            name: username,
            email: email,
            password: password,
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        })

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function registerUser(username, email, password, otp) {
    try {
        const response = await axios.post(`${baseUrl}user/register/`, {
            name: username,
            email: email,
            password: password,
            otp
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        })

        await SecureStore.setItemAsync(dataKey, JSON.stringify(response.data))

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function loginUser(email, password) {
    try {
        const response = await axios.post(`${baseUrl}user/login/`, {
            email: email,
            password: password
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        })

        await SecureStore.setItemAsync(dataKey, JSON.stringify(response.data))

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function postComment(animeId: string, comment: string) {
    try {
        const data = await getUserData()
        const response = await axios.post(`${baseUrl}user/${data.id}/comment/${animeId}`, {
            comment: comment
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        })

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function patchUserData(userId, username, email, password) {
    try {
        const response = await axios.patch(`${baseUrl}/user/${userId}/edit`, {
            name: username,
            email: email,
            password: password
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        })

        await SecureStore.setItemAsync(dataKey, JSON.stringify(response.data))

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function getUserData() {
    const data = await SecureStore.getItemAsync(dataKey)
    return data ? JSON.parse(data) : null
}

export async function logoutUser() {
    await SecureStore.deleteItemAsync(dataKey)
}