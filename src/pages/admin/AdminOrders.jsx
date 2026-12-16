import { useEffect, useState } from "react";
import Dropdown from "../../components/Dropdown.jsx";
import { useOrder } from "../../hooks/useOrder.js";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { glassClass, inputClass, primaryButton, secondaryButton } from "../../components/Styles.jsx";


// Order Statuses
const orderStatuses = [
    "PENDING",
    "CONFIRMED",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED"
];


// Filter Options
const orderStatusOptions = [
    { value: "", label: "All Order Status" },
    ...orderStatuses.map((status) => ({ value: status, label: status }))
];


const paymentStatusOptions = [
    { value: "", label: "All Payment Status" },
    { value: "PENDING", label: "Pending" },
    { value: "PAID", label: "Paid" },
    { value: "FAILED", label: "Failed" }
];


const paymentMethodOptions = [
    { value: "", label: "All Payment Methods" },
    { value: "COD", label: "Cash on Delivery" },
    { value: "ONLINE", label: "Online Payment" }
];


// Status Colors
const statusColors = {
    PENDING: "border-amber-400/20 bg-amber-500/10 text-amber-400",
    CONFIRMED: "border-indigo-400/20 bg-indigo-500/10 text-indigo-300",
    SHIPPED: "border-blue-400/20 bg-blue-500/10 text-sky-400",
    DELIVERED: "border-emerald-400/20 bg-emerald-500/10 text-emerald-400",
    CANCELLED: "border-red-400/20 bg-red-500/10 text-red-400",
    PAID: "border-emerald-400/20 bg-emerald-500/10 text-emerald-400",
    FAILED: "border-red-400/20 bg-red-500/10 text-red-400"
};


// Allowed Status Changes
const statusTransitions = {
    PENDING: ["CONFIRMED", "CANCELLED"],
    CONFIRMED: ["SHIPPED", "CANCELLED"],
    SHIPPED: ["DELIVERED"],
    DELIVERED: [],
    CANCELLED: []
};


// Available Status Options
const getAvailableStatuses = (order) => {

    // Do not process unverified online payments
    if (
        order.paymentMethod === "ONLINE" &&
        order.paymentStatus !== "PAID"
    ) {
        return [];
    }

    const statuses = statusTransitions[order.status] || [];

    // Refund functionality is not implemented yet
    if (order.paymentStatus === "PAID") {
        return statuses.filter(
            (status) => status !== "CANCELLED"
        );
    }

    return statuses;
};


// Reusable Status Badge
const StatusBadge = ({ status }) => {
    return (
        <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-medium
            ${statusColors[status] || "border-white/10 text-slate-400"}`}
        >
            {status}
        </span>
    );
};


// Format Date
const formatDate = (date) => {
    return date
        ? new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        })
        : "-";
};


const AdminOrders = () => {
    const { orders, loading, error, submitting, fetchAllOrders, handleUpdateOrderStatus } = useOrder();
    const [search, setSearch] = useState("");

    // Filter States
    const [statusFilter, setStatusFilter] = useState("");
    const [paymentFilter, setPaymentFilter] = useState("");
    const [methodFilter, setMethodFilter] = useState("");
    // Update Status States
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const [updatingId, setUpdatingId] = useState(null);
    const [successMessage, setSuccessMessage] = useState("");

    // Fetch Orders
    useEffect(() => {
        fetchAllOrders();
    }, [fetchAllOrders]);


    // Order Statistics
    const statistics = [
        {
            label: "Total Orders",
            value: orders.length,
            color: "text-sky-400"
        },
        {
            label: "Pending",
            value: orders.filter(
                (order) => order.status === "PENDING"
            ).length,
            color: "text-amber-400"
        },
        {
            label: "Confirmed",
            value: orders.filter(
                (order) => order.status === "CONFIRMED"
            ).length,
            color: "text-indigo-400"
        },
        {
            label: "Shipped",
            value: orders.filter(
                (order) => order.status === "SHIPPED"
            ).length,
            color: "text-blue-400"
        },
        {
            label: "Delivered",
            value: orders.filter(
                (order) => order.status === "DELIVERED"
            ).length,
            color: "text-emerald-400"
        },
        {
            label: "Cancelled",
            value: orders.filter(
                (order) => order.status === "CANCELLED"
            ).length,
            color: "text-red-400"
        }
    ];


    // Search and Filter Orders
    const filteredOrders = orders.filter((order) => {

        const query = search.toLowerCase().trim();

        const matchesSearch = [
            order.orderId,
            order.user?.username,
            order.user?.email,
            order.user?.phone,
            order.address?.fullName,
            order.address?.email,
            order.address?.phone
        ].some((value) =>
            String(value || "").toLowerCase().includes(query)
        );

        const matchesStatus =
            !statusFilter || order.status === statusFilter;

        const matchesPayment =
            !paymentFilter || order.paymentStatus === paymentFilter;

        const matchesMethod =
            !methodFilter || order.paymentMethod === methodFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPayment &&
            matchesMethod
        );
    });


    // Clear Filters
    const clearFilters = () => {
        setSearch("");
        setStatusFilter("");
        setPaymentFilter("");
        setMethodFilter("");
    };


    // Refresh Orders
    const handleRefresh = async () => {
        setSuccessMessage("");
        setSelectedStatuses({});

        await fetchAllOrders();
    };


    // Select New Status
    const handleStatusChange = (id, status) => {
        setSelectedStatuses((current) => ({
            ...current,
            [id]: status
        }));

        setSuccessMessage("");
    };


    // Update Order Status
    const handleStatusUpdate = async (order) => {

        const status = selectedStatuses[order._id];

        if (!status || submitting || loading) return;

        if (!getAvailableStatuses(order).includes(status)) {
            return;
        }

        const confirmed = window.confirm(
            `Change order status from ${order.status} to ${status}?`
        );

        if (!confirmed) return;

        setUpdatingId(order._id);
        setSuccessMessage("");

        const success = await handleUpdateOrderStatus(
            order._id,
            status
        );

        if (success) {
            setSuccessMessage("Order status updated successfully");

            setSelectedStatuses((current) => ({
                ...current,
                [order._id]: ""
            }));
        }

        setUpdatingId(null);
    };


    return (
        <section className="mx-auto max-w-7xl space-y-6 pb-8">

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                        Orders
                    </h1>

                    <p className="mt-1 text-sm text-slate-400">
                        Manage customer orders, payments and deliveries
                    </p>
                </div>

                <button
                    className={secondaryButton}
                    type="button"
                    onClick={handleRefresh}
                    disabled={loading || submitting}
                >
                    {loading ? "Refreshing..." : "Refresh Orders"}
                </button>

            </div>


            {/* Order Statistics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-6">

                {statistics.map((stat) => (

                    <div
                        className={`${glassClass} p-4 sm:p-5`}
                        key={stat.label}
                    >

                        <p className="text-xs text-slate-400">
                            {stat.label}
                        </p>

                        <p className={`mt-2 text-2xl font-bold sm:text-3xl ${stat.color}`}>
                            {stat.value}
                        </p>

                    </div>

                ))}

            </div>


            {/* Success Message */}
            {successMessage && (

                <div
                    className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
                    role="status"
                >

                    <p>{successMessage}</p>

                    <button
                        className="cursor-pointer hover:text-white"
                        type="button"
                        onClick={() => setSuccessMessage("")}
                        aria-label="Dismiss message"
                    >
                        ✕
                    </button>

                </div>

            )}


            {/* Error Message */}
            {error && (

                <p
                    className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                    role="alert"
                >
                    {error}
                </p>

            )}


            {/* Order Filters */}
            <div className={`${glassClass} relative z-50 overflow-visible space-y-4 p-4 sm:p-5`}>

                <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                        <h2 className="text-xl font-semibold text-slate-100">
                            Order Management
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Showing {filteredOrders.length} of {orders.length} orders
                        </p>
                    </div>

                    {(search || statusFilter || paymentFilter || methodFilter) && (

                        <button
                            className="cursor-pointer text-sm font-medium text-sky-400 hover:text-sky-300"
                            type="button"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    )}

                </div>


                {/* Search Orders */}
                <input
                    className={inputClass}
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search order ID, customer, email or phone..."
                    aria-label="Search orders"
                />


                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">

                    {/* Order Status Filter */}
                    <Dropdown
                        options={orderStatusOptions}
                        value={statusFilter}
                        onChange={setStatusFilter}
                        ariaLabel="Filter by order status"
                    />


                    {/* Payment Status Filter */}
                    <Dropdown
                        options={paymentStatusOptions}
                        value={paymentFilter}
                        onChange={setPaymentFilter}
                        ariaLabel="Filter by payment status"
                    />


                    {/* Payment Method Filter */}
                    <Dropdown
                        options={paymentMethodOptions}
                        value={methodFilter}
                        onChange={setMethodFilter}
                        ariaLabel="Filter by payment method"
                    />

                </div>

            </div>


            {/* Loading State */}
            {loading && (

                <div className="flex min-h-64 items-center justify-center">

                    <p className="animate-pulse text-sm font-medium text-sky-400">
                        Loading orders...
                    </p>

                </div>

            )}


            {/* Empty State */}
            {!loading && !error && filteredOrders.length === 0 && (

                <div className={`${glassClass} px-4 py-14 text-center`}>

                    <h2 className="text-lg font-semibold text-slate-200">
                        No orders found
                    </h2>

                    <p className="mt-2 text-sm text-slate-400">
                        {orders.length === 0
                            ? "Customer orders will appear here."
                            : "Try changing your search or filters."}
                    </p>

                </div>

            )}


            {/* Orders List */}
            <div className="relative z-0 grid grid-cols-1 items-start gap-4 2xl:grid-cols-2">

                {!loading && filteredOrders.map((order) => {

                    const availableStatuses = getAvailableStatuses(order);

                    const selectedStatus = selectedStatuses[order._id] || "";

                    return (

                        <article
                            className={`${glassClass} relative z-0 focus-within:z-40 min-w-0 overflow-visible transition-all hover:border-blue-400/25`}
                            key={order._id}
                        >

                            {/* Order Header */}
                            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 bg-white/2 p-4 sm:p-5">

                                <div className="min-w-0 flex-1">

                                    <p className="text-xs uppercase tracking-wider text-slate-500">
                                        Order ID
                                    </p>

                                    <h2 className="mt-1 break-all text-sm font-semibold text-slate-100">
                                        {order.orderId}
                                    </h2>

                                    <p className="mt-2 text-xs text-slate-400">
                                        {formatDate(order.createdAt)}
                                    </p>

                                </div>

                                <StatusBadge status={order.status} />

                            </div>


                            <div className="space-y-4 p-4 sm:p-5">

                                {/* Customer Information */}
                                <div className="flex flex-wrap items-center justify-between gap-4">

                                    <div className="flex min-w-0 items-center gap-3">

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-lg font-semibold text-sky-400">

                                            {(order.user?.username || order.address?.fullName || "U").charAt(0).toUpperCase()}

                                        </div>

                                        <div className="min-w-0">

                                            <p className="wrap-break-word text-sm font-semibold text-slate-100">

                                                {order.user?.username || order.address?.fullName || "Unknown Customer"}

                                            </p>

                                            <p className="mt-1 break-all text-xs text-slate-400">

                                                {order.user?.email || order.address?.email || "-"}

                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">

                                                {order.address?.phone || order.user?.phone || "-"}

                                            </p>

                                        </div>

                                    </div>


                                    {/* Order Amount */}
                                    <div>

                                        <p className="text-xs text-slate-500">
                                            Order Total
                                        </p>

                                        <p className="mt-1 text-xl font-bold text-sky-300">
                                            {formatCurrency(order.totalAmount)}
                                        </p>

                                    </div>

                                </div>


                                {/* Payment Information */}
                                <div className="grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-slate-950/20 p-4">

                                    <div>

                                        <p className="text-xs text-slate-500">
                                            Payment Method
                                        </p>

                                        <p className="mt-2 text-sm font-medium text-slate-200">

                                            {order.paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"}

                                        </p>

                                    </div>

                                    <div>

                                        <p className="mb-2 text-xs text-slate-500">
                                            Payment Status
                                        </p>

                                        <StatusBadge status={order.paymentStatus} />

                                    </div>

                                </div>


                                {/* Ordered Products */}
                                <details className="group rounded-xl border border-white/10 bg-slate-950/20">

                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white">

                                        Ordered Products ({order.items.length})

                                        <span className="text-xs text-slate-500 transition-transform group-open:rotate-180">
                                            ▼
                                        </span>

                                    </summary>

                                    <div className="divide-y divide-white/10 border-t border-white/10 px-4">

                                        {order.items.map((item, index) => (

                                            <div
                                                key={item._id || index}
                                                className="flex items-center gap-3 py-3"
                                            >

                                                {/* Product Image */}
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/5">

                                                    {item.imageUrl ? (

                                                        <img
                                                            className="h-full w-full object-contain p-1"
                                                            src={item.imageUrl}
                                                            alt={item.name}
                                                            loading="lazy"
                                                        />

                                                    ) : (

                                                        <span className="text-xs text-slate-500">
                                                            N/A
                                                        </span>

                                                    )}

                                                </div>


                                                {/* Product Information */}
                                                <div className="min-w-0 flex-1">

                                                    <p className="wrap-break-word text-sm font-medium text-slate-100">
                                                        {item.name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-400">
                                                        Quantity: {item.quantity}
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {formatCurrency(item.price)} each
                                                    </p>

                                                </div>


                                                {/* Product Total */}
                                                <p className="shrink-0 text-sm font-semibold text-slate-200">

                                                    {formatCurrency(
                                                        item.price * item.quantity
                                                    )}

                                                </p>

                                            </div>

                                        ))}

                                    </div>

                                </details>


                                {/* Shipping Details */}
                                <details className="group rounded-xl border border-white/10 bg-slate-950/20">

                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white">

                                        Shipping Details

                                        <span className="text-xs text-slate-500 transition-transform group-open:rotate-180">
                                            ▼
                                        </span>

                                    </summary>

                                    <div className="grid grid-cols-1 gap-4 border-t border-white/10 p-4 text-sm sm:grid-cols-2">

                                        <div className="space-y-2 wrap-break-word text-slate-400">

                                            <h3 className="font-semibold text-slate-200">
                                                Contact Details
                                            </h3>

                                            <p>{order.address?.fullName}</p>

                                            <p>{order.address?.email}</p>

                                            <p>{order.address?.phone}</p>

                                        </div>

                                        <div className="space-y-2 wrap-break-word text-slate-400">

                                            <h3 className="font-semibold text-slate-200">
                                                Delivery Address
                                            </h3>

                                            <p>{order.address?.address}</p>

                                            <p>
                                                {order.address?.city},{" "}
                                                {order.address?.state}
                                            </p>

                                            <p>
                                                PIN: {order.address?.pinCode}
                                            </p>

                                        </div>

                                    </div>

                                </details>


                                {/* Razorpay Details */}
                                {order.paymentMethod === "ONLINE" && (

                                    <details className="group rounded-xl border border-white/10 bg-slate-950/20">

                                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white">

                                            Razorpay Details

                                            <span className="text-xs text-slate-500 transition-transform group-open:rotate-180">
                                                ▼
                                            </span>

                                        </summary>

                                        <div className="space-y-4 border-t border-white/10 p-4">

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Razorpay Order ID
                                                </p>

                                                <p className="mt-1 break-all text-sm text-slate-300">
                                                    {order.razorpayOrderId || "Not available"}
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Razorpay Payment ID
                                                </p>

                                                <p className="mt-1 break-all text-sm text-slate-300">
                                                    {order.paymentId || "Not available"}
                                                </p>

                                            </div>

                                        </div>

                                    </details>

                                )}


                                {/* Update Order Status */}
                                <div className="space-y-3 border-t border-white/10 pt-4">

                                    <h3 className="text-sm font-semibold text-slate-200">
                                        Update Order Status
                                    </h3>


                                    {availableStatuses.length > 0 ? (

                                        <div className="flex flex-col gap-3 sm:flex-row">

                                            <Dropdown
                                                options={[
                                                    { value: "", label: "Select New Status" },
                                                    ...availableStatuses.map((status) => ({
                                                        value: status,
                                                        label: status
                                                    }))
                                                ]}
                                                value={selectedStatus}
                                                onChange={(status) => handleStatusChange(order._id, status)}
                                                disabled={submitting || loading}
                                                ariaLabel="Select new order status"
                                            />

                                            <button
                                                className={`${primaryButton} shrink-0`}
                                                type="button"
                                                onClick={() => handleStatusUpdate(order)}
                                                disabled={
                                                    submitting ||
                                                    loading ||
                                                    !availableStatuses.includes(selectedStatus)
                                                }
                                            >

                                                {updatingId === order._id
                                                    ? "Updating..."
                                                    : "Update Status"
                                                }

                                            </button>

                                        </div>

                                    ) : (

                                        <p className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-slate-400">

                                            {order.status === "DELIVERED"
                                                ? "This order has been delivered."
                                                : order.status === "CANCELLED"
                                                    ? "This order has been cancelled."
                                                    : order.paymentMethod === "ONLINE" &&
                                                        order.paymentStatus !== "PAID"
                                                        ? "Waiting for online payment confirmation."
                                                        : "No further status changes available."
                                            }

                                        </p>

                                    )}

                                </div>

                            </div>

                        </article>

                    );

                })}

            </div>

        </section>
    );
};

export default AdminOrders;