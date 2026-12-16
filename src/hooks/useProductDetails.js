import { useEffect, useState } from "react";
import { getProductById } from "../services/product.api.js";


export const useProductDetails = (id) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // Fetch a single product
    useEffect(() => {

        let active = true;

        const fetchProduct = async () => {

            setLoading(true);
            setError("");
            setProduct(null);

            try {
                const data = await getProductById(id);

                if (active) {
                    setProduct(data.product);
                }
            }
            catch (error) {
                if (active) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to fetch product"
                    );
                }
            }
            finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchProduct();

        return () => {
            active = false;
        };

    }, [id]);


    return { product, loading, error };
};