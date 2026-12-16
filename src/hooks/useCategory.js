import { useCallback, useContext, useEffect } from "react";
import { createCategory, deleteCategory, getAllCategories, updateCategory } from "../services/category.api.js";
import { CategoryContext } from "../context/CategoryContext.jsx";


export const useCategory = () => {
    const {
        categories,
        setCategories,
        loading,
        setLoading,
        error,
        setError,
        submitting,
        setSubmitting
    } = useContext(CategoryContext);


    // Fetch all categories
    const fetchCategories = useCallback(async () => {
        try {
            setError("");

            const data = await getAllCategories();
            setCategories(data.categories);
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch categories"
            );
        }
        finally {
            setLoading(false);
        }
    }, [setCategories, setError, setLoading]);


    // Create a new category
    const handleCreateCategory = async ({ name }) => {
        setSubmitting(true);
        setError("");

        try {
            await createCategory({ name });

            await fetchCategories();

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message || "Failed to create category"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    // Update an existing category
    const handleUpdateCategory = async (id, { name }) => {
        setSubmitting(true);
        setError("");

        try {
            await updateCategory(id, { name });

            await fetchCategories();

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message || "Failed to update category"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    // Delete a category
    const handleDeleteCategory = async (id) => {
        setSubmitting(true);
        setError("");

        try {
            await deleteCategory(id);

            await fetchCategories();

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message || "Failed to delete category"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    // Fetch categories when the component mounts
    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);


    return {
        categories,
        loading,
        error,
        setError,
        submitting,
        handleCreateCategory,
        handleUpdateCategory,
        handleDeleteCategory
    };
};