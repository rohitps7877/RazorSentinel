import axios from "axios";

const API = axios.create({
    baseURL: "https://razorsentinel.onrender.com/api"
});


// Add JWT token automatically
API.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


// AUTH

export const registerUser = async (userData) => {

    const response = await API.post(
        "/auth/register",
        userData
    );

    return response.data;
};


export const loginUser = async (userData) => {

    const response = await API.post(
        "/auth/login",
        userData
    );

    return response.data;
};


// USER

export const getUser = async (userId) => {

    const response = await API.get(
        `/users/${userId}`
    );

    return response.data;
};

// TRANSACTIONS

export const getTransactions = async () => {

    const response = await API.get(
        "/transactions"
    );

    return response.data;
};


// INVESTIGATIONS

export const getPendingInvestigations = async () => {

    const response = await API.get(
        "/investigations/pending"
    );

    return response.data;
};


export default API;