import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});


/**
 * @description Get all users
 */
export const getAllUsers = async () => {
    const response = await api.get("/api/admin/users");
    return response.data;
};


/**
 * @description Update a user by ID
 */
export const updateUser = async (id, user) => {
    const response = await api.put(`/api/admin/users/${id}`, user);
    return response.data;
};


/**
 * @description Delete a user by ID
 */
export const deleteUser = async (id) => {
    const response = await api.delete(`/api/admin/users/${id}`);
    return response.data;
};