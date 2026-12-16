import { useAuth } from '../hooks/useAuth.js'
import { Navigate } from "react-router";
import Loader from "../components/Loader.jsx"

const AdminRoutes = ({ children }) => {
    const { loading, isAuthenticated, isAdmin } = useAuth();

    if (loading) {
        return <Loader/>
    }

    // redirect unauthenticated users to the login page
    if (!isAuthenticated ) {
        return <Navigate to="/login" replace/>;
    }

    // redirect non-admin users to the homepage
    if (!isAdmin ) {
        return <Navigate to="/" replace/>;
    }

    return children;
};

export default AdminRoutes;