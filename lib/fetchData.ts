import axios from 'axios';
const baseUrl = "https://aniwatch.vannapps.com/api/"

export async function fetchWatch(id) {
    try {
        const response = await fetch(`${baseUrl}anime/watch/${id}`);
        const jsonData = await response.json();

        return jsonData
    } catch (error) {
        console.error(error);
    }
}

export async function fetchTopAiring() {
    try {
        const response = await fetch(`${baseUrl}anime/top-airing`);
        const jsonData = await response.json();

        return jsonData.results
    } catch (error) {
        console.error(error);
    }
}

export async function fetchRecentEpisodes() {
    try {
        const response = await fetch(`${baseUrl}anime/recent-episodes`);
        const jsonData = await response.json();

        return jsonData.results
    } catch (error) {
        console.error(error);
    }
}

export async function fetchTopEpisodes() {
    try {
        const response = await fetch(`${baseUrl}anime/top-episodes`);
        const jsonData = await response.json();

        return jsonData
    } catch (error) {
        console.error(error);
    }
}

export async function fetchInfo(id) {
    try {
        const response = await fetch(`${baseUrl}anime/info/${id}`);
        const jsonData = await response.json();

        return jsonData
    } catch (error) {
        console.error(error);
    }
}

export async function fetchSearch(id) {
    try {
        const response = await fetch(`${baseUrl}anime/search/${encodeURIComponent(id)}`);
        const jsonData = await response.json();

        return jsonData.results
    } catch (error) {
        console.error(error);
    }
}