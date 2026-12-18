import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { getMe, login, logout, register } from "../services/auth.api.js";


export const useAuth = () => {
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;


    // Check whether the user is logged in or not
    const isAuthenticated = user ? true : false;


    // Check whether the currently logged-in user has an admin role.
    const isAdmin = user?.role === "admin" ? true : false;


    const handleRegister = async ({ username, phone, email, password }) => {
        setLoading(true);

        try {
            const data = await register({ username, phone, email, password });
            setUser(data.user); // user: postman API
        }
        catch (error) {
            console.log(`handleRegister error: ${error}`)
        }
        finally {
            setLoading(false);
        }
    };


    const handleLogin = async ({ email, password }) => {
        setLoading(true);

        try {
            const data = await login({ email, password });
            setUser(data.user);
        }
        catch (error) {
            console.log(`handleLogin error: ${error}`);
        }
        finally {
            setLoading(false);
        }
    };


    const handleLogout = async () => {
        setLoading(true);

        try {
            const data = await logout();
            setUser(null);
        } catch (error) {
            console.log(`handleLogout error: ${error}`);
        }
        finally {
            setLoading(false);
        }
    };


    useEffect(() => {

        const getAndSetUser = async () => {
            try {
                const data = await getMe();
                setUser(data.user);
            }
            catch (error) {
                if (error.response?.status === 401) {
                    setUser(null);
                }
                else {
                    console.log("getAndSetUser error:", error);
                }
            }
            finally {
                setLoading(false);
            }
        };

        getAndSetUser();

    }, []);


    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout,
        isAuthenticated,
        isAdmin
    };
};