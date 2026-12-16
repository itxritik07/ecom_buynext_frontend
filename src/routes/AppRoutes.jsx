import { createBrowserRouter } from "react-router";

// User Pages
import Home from "../pages/Home.jsx";
import Register from "../pages/auth/Register.jsx";
import Login from "../pages/auth/Login.jsx";
import Products from "../pages/Products.jsx";
import ProductDescription from "../pages/ProductDescription.jsx";
import MyOrders from "../pages/MyOrders.jsx";
import Cart from "../pages/Cart.jsx";
import Checkout from "../pages/Checkout.jsx";

// Support Pages
import HelpCenter from "../pages/support/HelpCenter.jsx";
import ReturnsRefunds from "../pages/support/ReturnsRefunds.jsx";
import ShippingPolicy from "../pages/support/ShippingPolicy.jsx";
import PrivacyPolicy from "../pages/support/PrivacyPolicy.jsx";
import TermsOfService from "../pages/support/TermsOfService.jsx";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import AdminUsers from "../pages/admin/AdminUsers.jsx";
import AdminProducts from "../pages/admin/AdminProducts.jsx";
import AdminCategories from "../pages/admin/AdminCategories.jsx";
import AdminOrders from "../pages/admin/AdminOrders.jsx";

// Route Protection
import ProtectedRoutes from "./ProtectedRoutes.jsx";
import AdminRoutes from "./AdminRoutes.jsx";

// Context Providers
import { CategoryProvider } from "../context/CategoryContext.jsx";
import { ProductProvider } from "../context/ProductContext.jsx";

export const AppRoutes = createBrowserRouter([
    {
        path: "/",
        element: (
            <CategoryProvider>
                <ProductProvider>
                    <Home />
                </ProductProvider>
            </CategoryProvider>
        )
    },
    {
        path: "/products",
        element: (
            <CategoryProvider>
                <ProductProvider>
                    <Products />
                </ProductProvider>
            </CategoryProvider>
        )
    },
    {
        path: "/products/:id",
        element: <ProductDescription />
    },
    {
        path: "/cart",
        element: <Cart />
    },
    {
        path: "/my-orders",
        element: (
            <ProtectedRoutes>
                <MyOrders />
            </ProtectedRoutes>
        )
    },

    // Authentication Routes
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login />
    },

    // Checkout Route
    {
        path: "/checkout",
        element: (
            <ProtectedRoutes>
                <Checkout />
            </ProtectedRoutes>
        )
    },

    // Support Routes
    {
        path: "/help-center",
        element: <HelpCenter />
    },
    {
        path: "/returns-refunds",
        element: <ReturnsRefunds />
    },
    {
        path: "/shipping-policy",
        element: <ShippingPolicy />
    },
    {
        path: "/privacy-policy",
        element: <PrivacyPolicy />
    },
    {
        path: "/terms-of-service",
        element: <TermsOfService />
    },

    // Admin Routes
    {
        path: "/admin",
        element: (
            <AdminRoutes>
                <CategoryProvider>
                    <ProductProvider>
                        <AdminDashboard />
                    </ProductProvider>
                </CategoryProvider>
            </AdminRoutes>
        ),
        children: [
            {
                path: "categories",
                element: <AdminCategories />
            },
            {
                path: "products",
                element: <AdminProducts />
            },
            {
                path: "users",
                element: <AdminUsers />
            },
            {
                path: "orders",
                element: <AdminOrders />
            }
        ]
    }
]);