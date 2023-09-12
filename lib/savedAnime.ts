import axios from 'axios';
import { getUserData } from './fetchUser';
import * as auth from 'firebase/auth'
import config from "../config.json"

export async function addToSavedAnime(value) {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.post(`${config["API_BASE_URL"]}/user/saved`, {
            title: value.title,
            animeId: value.id,
            image: value.image,
        }, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                Authorization: "Bearer " + token
            }
        })

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function removeFromSavedAnime(value) {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.delete(`${config["API_BASE_URL"]}/user/saved/${value.id}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        })

        return ({ data: response.data })
    } catch (error) {
        if (error.response) {
            return ({ error: error.response.data })
        }
    }
}

export async function getSavedAnime() {
    const token = await auth.getIdToken(auth.getAuth().currentUser)
    const response = await axios.get(`${config["API_BASE_URL"]}/user/saved/`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            Authorization: "Bearer " + token
        }
    })

    return response.data.saved
}