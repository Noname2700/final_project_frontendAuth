import axios from 'axios';

const BASE_URL = process.env.API_BASE_URL;

export function checkResponse(response) {
    return response.data;
}

axios.post(`${BASE_URL}/signup`)
    .then(response => {
        console.log(response.data);
    }).catch(error => {
        console.error("Error fetching data: ", error);
    });

axios.post(`${BASE_URL}/signin`).then(response => {
    console.log(response.data);
}).catch(error => {
    console.error("Error fetching data: ", error);
});
