import Loader from '../components/Loader.jsx';
import { useAuth } from '../hooks/useAuth.js'
import { Navigate } from "react-router";


const ProtectedRoutes = ({ children }) => {
    const { loading, isAuthenticated } = useAuth();

    if (loading) {
        return <Loader />
    }

    // redirect unauthenticated users to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoutes;