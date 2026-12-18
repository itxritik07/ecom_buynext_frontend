import api from "./axios";



/**
 * @description Create a new order
 */
export const createOrder = async (orderData) => {
    const response = await api.post("/api/orders/create", orderData);
    return response.data;
};


/**
 * @description Verify an online payment
 */
export const verifyPayment = async (paymentData) => {
    const response = await api.post("/api/orders/verify-payment",
        paymentData
    );
    return response.data;
};


/**
 * @description Get orders for the current user
 */
export const getMyOrders = async () => {
    const response = await api.get("/api/orders/my-orders");
    return response.data;
};


/**
 * @description Get all orders for admin
 */
export const getAllOrders = async () => {
    const response = await api.get("/api/orders");
    return response.data;
};


/**
 * @description Update an order status for admin
 */
export const updateOrderStatus = async (id, status) => {
    const response = await api.patch(`/api/orders/${id}/status`,
        { status }
    );

    return response.data;
};