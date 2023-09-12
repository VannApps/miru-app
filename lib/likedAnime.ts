import axios from 'axios';
import { getUserData } from './fetchUser';
import * as auth from 'firebase/auth'
import config from "../config.json"

export async function addToLikedAnime(value): Promise<void> {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        await axios.post(`${config["API_BASE_URL"]}/user/liked/${value}`, {}, {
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

export async function removeFromLikedAnime(value): Promise<void> {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        await axios.delete(`${config["API_BASE_URL"]}/user/liked/${value}`, {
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

export async function getLikedAnime() {
    const token = await auth.getIdToken(auth.getAuth().currentUser)
    const response = await axios.get(`${config["API_BASE_URL"]}/user/liked/`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            Authorization: "Bearer " + token
        }
    })

    return response.data
}