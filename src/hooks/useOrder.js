import { useCallback, useState } from "react";
import { createOrder, verifyPayment, getMyOrders, updateOrderStatus, getAllOrders } from "../services/order.api.js";

export const useOrder = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [orders, setOrders] = useState([]);
    const [submitting, setSubmitting] = useState(false);


    // Place order
    const handleCreateOrder = async (orderData) => {
        setLoading(true);
        setError("");

        try {

            if (
                orderData.paymentMethod === "ONLINE" &&
                !window.Razorpay
            ) {
                throw new Error("Razorpay failed to load");
            }

            const data = await createOrder(orderData);

            // Cash on Delivery
            if (orderData.paymentMethod === "COD") {
                return true;
            }

            // Online payment
            return await new Promise((resolve) => {

                const options = {
                    key: data.key,
                    amount: data.razorpayOrder.amount,
                    currency: data.razorpayOrder.currency,

                    name: "BuyNext",
                    description: "Order Payment",

                    order_id: data.razorpayOrder.id,

                    prefill: {
                        name: orderData.address.fullName,
                        email: orderData.address.email,
                        contact: orderData.address.phone
                    },

                    theme: {
                        color: "#6366f1"
                    },

                    // Successful payment
                    handler: async (response) => {
                        try {
                            await verifyPayment(response);

                            resolve(true);
                        }
                        catch (error) {
                            setError(
                                "Payment confirmation is pending. Check My Orders before paying again."
                            );

                            resolve(false);
                        }
                    },

                    // Payment window closed
                    modal: {
                        ondismiss: () => {
                            setError("Payment window closed");

                            resolve(false);
                        }
                    }
                };

                const razorpay = new window.Razorpay(options);

                razorpay.on("payment.failed", (response) => {
                    setError(
                        response.error?.description ||
                        "Payment failed"
                    );
                });

                razorpay.open();
            });
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to place order"
            );

            return false;
        }
        finally {
            setLoading(false);
        }
    };


    // Fetch currently logged-in user's orders
    const fetchMyOrders = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getMyOrders();

            setOrders(data.orders);
        }
        catch (error) {
            setError(
                error.response?.data?.message || "Failed to fetch orders"
            );
        }
        finally {
            setLoading(false);
        }
    };


    // Fetch all orders (Admin)
    const fetchAllOrders = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getAllOrders();

            setOrders(data.orders || []);

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch orders"
            );

            return false;
        }
        finally {
            setLoading(false);
        }
    }, []);


    // Update order status (Admin)
    const handleUpdateOrderStatus = async (id, status) => {
        setSubmitting(true);
        setError("");

        try {
            const data = await updateOrderStatus(id, status);

            setOrders((currentOrders) =>
                currentOrders.map((order) =>
                    order._id === id
                        ? {
                            ...order,
                            ...data.order,
                            user: order.user
                        }
                        : order
                )
            );

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update order status"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    return { orders, loading, error, setError, submitting, handleCreateOrder, fetchMyOrders, fetchAllOrders, handleUpdateOrderStatus }
};