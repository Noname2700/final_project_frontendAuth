import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function checkResponse(response) {
    return response.data;
}

export function signup(userData) {
    return axios.post(`${BASE_URL}/signup`, userData)
        .then(checkResponse);
}

export function signin(credentials) {
    return axios.post(`${BASE_URL}/signin`, credentials)
        .then(checkResponse);
}
