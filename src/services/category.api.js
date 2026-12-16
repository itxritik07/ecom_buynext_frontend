import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});


/**
 * @description Get all categories
 */
export const getAllCategories = async () => {
    const response = await api.get("/api/category/all-categories");
    return response.data;
};


/**
 * @description Create a new category
 */
export const createCategory = async ({ name }) => {
    const response = await api.post("/api/category/create-category", { name });
    return response.data;
};


/**
 * @description Update an existing category
 */
export const updateCategory = async (id, { name }) => {
    const response = await api.put(`/api/category/update-category/${id}`, { name });
    return response.data;
};



/**
 * @description Delete a category
 */
export const deleteCategory = async (id) => {
    const response = await api.delete(`/api/category/delete-category/${id}`);
    return response.data;
};