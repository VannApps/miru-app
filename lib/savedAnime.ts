import axios from 'axios';
import { getUserData } from './fetchUser';

const baseUrl = "https://aniwatch.vannapps.com/api/"

export async function addToSavedAnime(value) {
    try {
        const data = await getUserData()
        const response = await axios.post(`${baseUrl}user/${data.id}/saved/add`, {
            title: value.title,
            animeId: value.id,
            image: value.image,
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

export async function removeFromSavedAnime(value) {
    try {
        const data = await getUserData()
        const response = await axios.post(`${baseUrl}user/${data.id}/saved/remove`, {
            animeId: value.id,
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

export async function getSavedAnime() {
    const data = await getUserData()
    const response = await axios.get(`${baseUrl}user/${data.id}/saved/`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        }
    })

    return (response.data)
}