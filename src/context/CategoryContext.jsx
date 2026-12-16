import { createContext, useState } from "react";

export const CategoryContext = createContext(null);

export const CategoryProvider = ({ children }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const value = {
        categories,
        setCategories,
        loading,
        setLoading,
        error,
        setError,
        submitting,
        setSubmitting
    };

    return (
        <CategoryContext.Provider value={value}>
            {children}
        </CategoryContext.Provider>
    )
};