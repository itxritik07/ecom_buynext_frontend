import { useCallback, useContext, useEffect } from "react";
import { createProduct, updateProduct, deleteProduct, getAllProducts, getProductsByCategory } from "../services/product.api.js";
import { ProductContext } from "../context/ProductContext.jsx";


export const useProduct = () => {
    const {
        products,
        setProducts,
        loading,
        setLoading,
        error,
        setError,
        submitting,
        setSubmitting
    } = useContext(ProductContext);


    // Fetch all products
    const fetchProducts = useCallback(async () => {
        try {
            setError("");

            const data = await getAllProducts();

            setProducts(data.products);
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch products"
            );
        }
        finally {
            setLoading(false);
        }
    }, [setProducts, setError, setLoading]);


    // Fetch products by category
    const fetchProductsByCategory = async (categoryId) => {
        setLoading(true);
        setError("");

        try {
            const data = await getProductsByCategory(categoryId);

            setProducts(data.products);
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch products"
            );
        }
        finally {
            setLoading(false);
        }
    };


    // Create a new product
    const handleCreateProduct = async (product) => {
        setSubmitting(true);
        setError("");

        try {
            await createProduct(product);

            await fetchProducts();

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create product"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    // Update an existing product
    const handleUpdateProduct = async (id, product) => {
        setSubmitting(true);
        setError("");

        try {
            await updateProduct(id, product);

            await fetchProducts();

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update product"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    // Delete a product
    const handleDeleteProduct = async (id) => {
        setSubmitting(true);
        setError("");

        try {
            await deleteProduct(id);

            await fetchProducts();

            return true;
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete product"
            );

            return false;
        }
        finally {
            setSubmitting(false);
        }
    };


    // Fetch products when the component mounts
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);


    return {
        products,
        loading,
        error,
        setError,
        submitting,
        fetchProducts,
        fetchProductsByCategory,
        handleCreateProduct,
        handleUpdateProduct,
        handleDeleteProduct
    }
};