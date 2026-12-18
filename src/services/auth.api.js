import api from './axios';


/**
 * @description Register a new user
 */
export const register = async ({ username, phone, email, password }) => {
    const response = await api.post("/api/auth/register", {
        username, phone, email, password
    });

    return response.data;
};


/**
 * @description Login a user
 */
export const login = async ({ email, password }) => {
    const response = await api.post("/api/auth/login", {
        email, password
    });

    return response.data;
};


/**
 * @description Clear token from user cookie
 */
export const logout = async () => {
    const response = await api.post("/api/auth/logout");

    return response.data;
};


/**
 * @description Get the current logged in user details
 */
export const getMe = async () => {
    const response = await api.get("/api/auth/get-me");

    return response.data;
};