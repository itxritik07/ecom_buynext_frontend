import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useOrder } from "../hooks/useOrder.js";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";


// Order status styles
const statusStyles = {
  PENDING: "border-amber-400/20 bg-amber-500/10 text-amber-300",
  CONFIRMED: "border-indigo-400/20 bg-indigo-500/10 text-indigo-300",
  SHIPPED: "border-blue-400/20 bg-blue-500/10 text-blue-300",
  DELIVERED: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
  CANCELLED: "border-red-400/20 bg-red-500/10 text-red-300",
  PAID: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
  FAILED: "border-red-400/20 bg-red-500/10 text-red-300"
};


// Order progress steps
const orderSteps = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED"
];


// Filter options
const filters = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED"
];


// Format price
const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(price);
};


// Format date
const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};


const MyOrders = () => {

  const {
    orders,
    loading,
    error,
    fetchMyOrders
  } = useOrder();

  const [selectedStatus, setSelectedStatus] = useState("ALL");


  // Fetch orders when page loads
  useEffect(() => {
    fetchMyOrders();
  }, []);


  // Filter orders
  const filteredOrders = selectedStatus === "ALL"
    ? orders
    : orders.filter((order) => order.status === selectedStatus);


  // Order statistics
  const activeOrders = orders.filter((order) =>
    ["PENDING", "CONFIRMED", "SHIPPED"].includes(order.status)
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "DELIVERED"
  ).length;


  const orderStats = [
    {
      label: "Total Orders",
      value: orders.length,
      color: "text-indigo-300"
    },
    {
      label: "Active Orders",
      value: activeOrders,
      color: "text-blue-300"
    },
    {
      label: "Delivered Orders",
      value: deliveredOrders,
      color: "text-emerald-300"
    }
  ];


  return (
    <>

      <Navbar />

      <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8 text-slate-100">

        <div className="mx-auto max-w-7xl space-y-6 px-4 pb-12 pt-14 sm:px-6 lg:px-8">


          {/* Page Heading */}
          <div className="flex flex-col sm:flex-row  sm:items-center sm:justify-between gap-4 mb-8">

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                My Orders
              </h1>

              <p className="text-sm text-slate-400 mt-2">
                View and track all your orders.
              </p>
            </div>

            <Link
              className="inline-flex items-center justify-center  rounded-xl border border-indigo-400/30  bg-indigo-500/10 px-5 py-3 text-sm  font-medium text-indigo-200  hover:bg-indigo-500/20  backdrop-blur-xl transition-all"
              to="/products"
            >
              Continue Shopping
            </Link>

          </div>


          {/* Loading State */}
          {loading ? (

            <div className="space-y-5 animate-pulse">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-52 rounded-2xl  border border-white/10 bg-white/5  backdrop-blur-xl"
                />
              ))}

              <p className="text-center text-slate-400 text-sm">
                Loading your orders...
              </p>

            </div>

          ) : error ? (

            /* Error State */
            <div className="rounded-2xl border  border-red-400/20 bg-red-500/5  backdrop-blur-xl p-10 text-center">

              <h2 className="text-xl font-semibold text-red-300">
                Unable to load orders
              </h2>

              <p className="text-sm text-slate-400 mt-2">
                {error}
              </p>

              <button
                className="mt-5 rounded-xl border  border-white/10 bg-white/5 px-6 py-2.5  text-sm hover:bg-white/10 transition"
                onClick={fetchMyOrders}
              >
                Try Again
              </button>

            </div>

          ) : orders.length === 0 ? (

            /* Empty Orders */
            <div className="rounded-2xl border border-white/10  bg-white/5 backdrop-blur-xl  py-20 px-5 text-center">

              <div className="w-20 h-20 mx-auto mb-6  flex items-center justify-center  rounded-2xl border border-indigo-400/20  bg-indigo-500/10">

                <svg
                  className="w-10 h-10 text-indigo-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>

              </div>

              <h2 className="text-2xl font-semibold">
                No orders yet
              </h2>

              <p className="text-sm text-slate-400 mt-3">
                Your orders will appear here once you
                start shopping.
              </p>

              <Link
                className="inline-block mt-6 rounded-xl  border border-indigo-400/30  bg-indigo-500/20 px-6 py-3  text-indigo-100 font-medium  hover:bg-indigo-500/30 transition"
                to="/products"
              >
                Start Shopping
              </Link>

            </div>

          ) : (

            <>

              {/* Order Statistics */}
              <div className="grid grid-cols-1  sm:grid-cols-3 gap-4 mb-8">

                {orderStats.map((stat) => (

                  <div
                    className="rounded-2xl border  border-white/10 bg-white/5  backdrop-blur-xl p-5  hover:bg-white/[0.07]  transition-all"
                    key={stat.label}
                  >

                    <p className="text-sm text-slate-400">
                      {stat.label}
                    </p>

                    <h2 className={`text-3xl font-bold
                                        mt-2 ${stat.color}`}>
                      {stat.value}
                    </h2>

                  </div>

                ))}

              </div>


              {/* Order Filters */}
              <div className="flex flex-wrap gap-2 mb-6">

                {filters.map((status) => (

                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`rounded-xl border px-4 py-2.5  text-xs sm:text-sm font-medium  capitalize transition-all  backdrop-blur-xl
                        ${selectedStatus === status
                        ? "border-indigo-400/40 bg-indigo-500/20 text-indigo-200"
                        : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                      }`}
                  >

                    {status === "ALL" ? "All Orders" : status.toLowerCase()}

                  </button>

                ))}

              </div>


              {/* Orders Count */}
              <p className="text-sm text-slate-400 mb-4">
                Showing {filteredOrders.length} of {orders.length} orders
              </p>


              {/* Orders List */}
              <div className="space-y-6">

                {filteredOrders.length === 0 ? (

                  <div className="rounded-2xl border  border-white/10 bg-white/5  backdrop-blur-xl p-12 text-center">

                    <p className="text-slate-400">
                      No {selectedStatus.toLowerCase()} orders found.
                    </p>

                    <button
                      onClick={() => setSelectedStatus("ALL")}
                      className="mt-4 text-sm text-indigo-300  hover:text-indigo-200 transition"
                    >
                      View All Orders
                    </button>

                  </div>

                ) : filteredOrders.map((order) => (

                  <section
                    key={order._id}
                    className="rounded-2xl border  border-white/10 bg-white/5  backdrop-blur-xl overflow-hidden"
                  >


                    {/* Order Header */}
                    <div className="flex flex-col  sm:flex-row sm:items-center  sm:justify-between gap-4  border-b border-white/10  bg-white/2 p-5 sm:p-6">

                      <div className="min-w-0">

                        <p className="text-xs  uppercase tracking-wider  text-slate-500 mb-1">
                          Order ID
                        </p>

                        <h2 className="text-sm sm:text-base  font-semibold break-all  text-slate-200">
                          {order.orderId}
                        </h2>

                        <p className="text-xs  text-slate-400 mt-2">
                          Placed on {formatDate(order.createdAt)}
                        </p>

                      </div>

                      <span className={`self-start sm:self-auto  rounded-lg border px-3 py-1.5  text-xs font-medium
                        ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>

                    </div>


                    {/* Order Content */}
                    <div className="p-5 sm:p-6">

                      {/* Order Products */}
                      <div className="divide-y divide-white/10">

                        {order.items.map((item) => (

                          <div
                            className="flex items-center  gap-3 sm:gap-5 py-4  first:pt-0 last:pb-0"
                            key={item._id}
                          >

                            {/* Product Image */}
                            <div className="w-16 h-16  sm:w-20 sm:h-20   shrink-0 rounded-xl  border border-white/10  bg-white/5 overflow-hidden">

                              <img
                                className="w-full h-full object-cover"
                                src={item.imageUrl}
                                alt={item.name}
                                loading="lazy"
                              />

                            </div>


                            {/* Product Details */}
                            <div className="flex-1 min-w-0">

                              <h3 className="text-sm  sm:text-base font-medium  text-slate-100  wrap-break-word">
                                {item.name}
                              </h3>

                              <p className="text-xs  text-slate-400 mt-1">
                                Quantity: {item.quantity}
                              </p>

                              <p className="text-xs  text-slate-500 mt-1">
                                {formatPrice(item.price)} each
                              </p>

                            </div>


                            {/* Product Total */}
                            <p className="text-sm  sm:text-base font-semibold  text-indigo-200  whitespace-nowrap">

                              {formatPrice(
                                item.price * item.quantity
                              )}

                            </p>

                          </div>

                        ))}

                      </div>


                      {/* Order Progress */}
                      {order.status !== "CANCELLED" ? (

                        <div className="mt-6 pt-6  border-t border-white/10">

                          <h3 className="text-sm  font-medium mb-5">
                            Order Progress
                          </h3>

                          <div className="flex">

                            {orderSteps.map((step, index) => {

                              const isCompleted =
                                index <= orderSteps.indexOf(order.status);

                              return (

                                <div
                                  className="flex-1 relative  flex flex-col items-center"
                                  key={step}
                                >

                                  {/* Connecting Line */}
                                  {index !== 0 && (

                                    <div className={`absolute  top-3 -left-1/2  w-full h-0.5
                                        ${isCompleted ? "bg-indigo-400/70" : "bg-white/10"}`}
                                    />

                                  )}


                                  {/* Progress Circle */}
                                  <div className={`relative z-10  w-6 h-6 rounded-full  flex items-center justify-center  border text-xs
                                      ${isCompleted ? "bg-indigo-500 border-indigo-400 text-white" : "bg-slate-800 border-white/10 text-slate-500"}`}
                                  >

                                    {isCompleted ? "✓" : index + 1}

                                  </div>


                                  {/* Step Name */}
                                  <span className={`mt-3  text-[10px] sm:text-xs  capitalize
                                      ${isCompleted ? "text-indigo-300" : "text-slate-500"}`}
                                  >

                                    {step.toLowerCase()}

                                  </span>

                                </div>

                              );

                            })}

                          </div>

                        </div>

                      ) : (

                        /* Cancelled Order */
                        <div className="mt-6 rounded-xl  border border-red-400/20  bg-red-500/5 p-4">

                          <p className="text-sm text-red-300">
                            This order has been cancelled.
                          </p>

                        </div>

                      )}


                      {/* Payment Details */}
                      <div className="grid grid-cols-2  sm:grid-cols-3 gap-5  mt-6 pt-6 border-t border-white/10">

                        <div>

                          <p className="text-xs  text-slate-500 mb-2">
                            Payment Method
                          </p>

                          <p className="text-sm  font-medium text-slate-200">

                            {order.paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"}

                          </p>

                        </div>


                        <div>

                          <p className="text-xs  text-slate-500 mb-2">
                            Payment Status
                          </p>

                          <span className={`inline-block  rounded-lg border  px-2.5 py-1 text-xs  font-medium
                              ${statusStyles[order.paymentStatus]}`}
                          >

                            {order.paymentStatus}

                          </span>

                        </div>


                        <div className="col-span-2  sm:col-span-1 sm:text-right">

                          <p className="text-xs  text-slate-500 mb-1">
                            Total Amount
                          </p>

                          <h3 className="text-xl  sm:text-2xl font-bold  text-indigo-300">

                            {formatPrice(order.totalAmount)}

                          </h3>

                        </div>

                      </div>


                      {/* Shipping Details */}
                      <details className="group mt-6  rounded-xl border border-white/10  bg-slate-950/20">

                        <summary className="flex items-center  justify-between cursor-pointer  list-none px-4 py-3.5  text-sm font-medium  text-slate-300  hover:text-white transition">

                          View Shipping Details

                          <svg
                            className="w-4 h-4  text-slate-400  group-open:rotate-180  transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m6 9 6 6 6-6"
                            />
                          </svg>

                        </summary>


                        <div className="grid grid-cols-1  sm:grid-cols-2 gap-5  border-t border-white/10  p-4 text-sm">

                          <div className="space-y-1.5  text-slate-400 wrap-break-word">

                            <p className="font-medium
                                                        text-slate-200">
                              {order.address.fullName}
                            </p>

                            <p>{order.address.email}</p>

                            <p>{order.address.phone}</p>

                          </div>


                          <div className="space-y-1.5  text-slate-400 wrap-break-word">

                            <p className="font-medium  text-slate-200">
                              Delivery Address
                            </p>

                            <p>{order.address.address}</p>

                            <p>
                              {order.address.city},{" "}
                              {order.address.state}
                            </p>

                            <p>
                              PIN: {order.address.pinCode}
                            </p>

                          </div>

                        </div>

                      </details>


                      {/* Razorpay Payment ID */}
                      {order.paymentId && (

                        <div className="mt-4 text-xs  text-slate-500 break-all">

                          Payment ID:{" "}
                          <span className="text-slate-400">
                            {order.paymentId}
                          </span>

                        </div>

                      )}

                    </div>

                  </section>

                ))}

              </div>

            </>

          )}

        </div>

      </main>

      <Footer />

    </>
  );
};

export default MyOrders;