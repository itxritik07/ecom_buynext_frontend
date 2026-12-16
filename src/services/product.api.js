import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});


/**
 * @description Get all products
 */
export const getAllProducts = async () => {
    const response = await api.get("/api/products");
    return response.data;
};


/**
 * @description Get a product by ID
 */
export const getProductById = async (id) => {
    const response = await api.get(`/api/products/${id}`);
    return response.data;
};


/**
 * @description Get products by category
 */
export const getProductsByCategory = async (categoryId) => {
    const response = await api.get(`/api/products/category/${categoryId}`);
    return response.data;
};


/**
* @description Create a new product
*/
export const createProduct = async (product) => {
    const response = await api.post("/api/products", product);
    return response.data;
};


/**
 * @description Update an existing product
 */
export const updateProduct = async (id, product) => {
    const response = await api.put(`/api/products/${id}`, product);
    return response.data;
};


/**
 * @description Delete a product
 */
export const deleteProduct = async (id) => {
    const response = await api.delete(`/api/products/${id}`);
    return response.data;
};