import axios from 'axios';

const token = JSON.parse(localStorage.getItem('user'))  || '';

export const apiClient = axios.create({
    baseURL: 'https://api-inventary.onrender.com/apinv',
    headers: {
        "Authorization": token.token
    }
});