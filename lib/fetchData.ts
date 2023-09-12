import axios from 'axios';
import config from "../config.json"
import * as auth from 'firebase/auth'

export async function fetchWatch(id) {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.get(`${config["API_BASE_URL"]}/anime/watch/${id}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        return response.data
    } catch (error) {
        console.error(error);
    }
}

export async function fetchTopAiring() {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.get(`${config["API_BASE_URL"]}/anime/top-airing`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        return response.data.results
    } catch (error) {
        console.error(error);
    }
}

export async function fetchRecentEpisodes() {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.get(`${config["API_BASE_URL"]}/anime/recent-episodes`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        return response.data.results
    } catch (error) {
        console.error(error);
    }
}

export async function fetchTopEpisodes() {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.get(`${config["API_BASE_URL"]}/anime/top-episodes`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        return response.data
    } catch (error) {
        console.error(error);
    }
}

export async function fetchInfo(id) {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.get(`${config["API_BASE_URL"]}/anime/info/${id}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        return response.data
    } catch (error) {
        console.error(error);
    }
}

export async function fetchSearch(id) {
    try {
        const token = await auth.getIdToken(auth.getAuth().currentUser)
        const response = await axios.get(`${config["API_BASE_URL"]}/anime/search/${encodeURIComponent(id)}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        return response.data.results
    } catch (error) {
        console.error(error);
    }
}