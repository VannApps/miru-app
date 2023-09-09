import axios from 'axios';
import { getUserData } from './fetchUser';

const baseUrl = "https://aniwatch.vannapps.com/api/"

export async function addToLikedAnime(value) {
    try {
        const data = await getUserData()
        const response = await axios.post(`${baseUrl}user/${data.id}/liked/${value}`, {}, {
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

export async function removeFromLikedAnime(value) {
    try {
        const data = await getUserData()
        const response = await axios.delete(`${baseUrl}user/${data.id}/liked/${value}`, {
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

export async function getLikedAnime() {
    const data = await getUserData()
    const response = await axios.get(`${baseUrl}user/${data.id}/liked/`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        }
    })

    return (response.data)
}