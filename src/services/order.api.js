import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/orders",
    withCredentials: true
});


/**
 * @description Create a new order
 */
export const createOrder = async (orderData) => {
    const response = await api.post("/create", orderData);
    return response.data;
};


/**
 * @description Verify an online payment
 */
export const verifyPayment = async (paymentData) => {
    const response = await api.post("/verify-payment",
        paymentData
    );
    return response.data;
};


/**
 * @description Get orders for the current user
 */
export const getMyOrders = async () => {
    const response = await api.get("/my-orders");
    return response.data;
};


/**
 * @description Get all orders for admin
 */
export const getAllOrders = async () => {
    const response = await api.get("/");
    return response.data;
};


/**
 * @description Update an order status for admin
 */
export const updateOrderStatus = async (id, status) => {
    const response = await api.patch(`/${id}/status`,
        { status }
    );

    return response.data;
};