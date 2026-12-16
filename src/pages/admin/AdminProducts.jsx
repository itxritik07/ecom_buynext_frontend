import { useState, useRef } from "react";
import Dropdown from "../../components/Dropdown.jsx";
import { useCategory } from "../../hooks/useCategory.js";
import { useProduct } from "../../hooks/useProduct.js";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { glassClass, inputClass, labelClass, primaryButton, secondaryButton } from "../../components/Styles.jsx";
import Loader from "../../components/Loader.jsx";


const emptyForm = {
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "0",
    imageUrl: ""
};


const stockOptions = [
    { value: "", label: "All Stock Status" },
    { value: "inStock", label: "In Stock" },
    { value: "lowStock", label: "Low Stock" },
    { value: "outOfStock", label: "Out of Stock" }
];


const AdminProducts = () => {
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [stockFilter, setStockFilter] = useState("");
    const formRef = useRef(null);

    const {
        products,
        loading,
        error,
        setError,
        submitting,
        handleCreateProduct,
        handleUpdateProduct,
        handleDeleteProduct
    } = useProduct();

    const {
        categories,
        loading: categoriesLoading,
        error: categoriesError
    } = useCategory();


    // Category Dropdown Options
    const categoryOptions = categories.map((category) => ({
        value: category._id,
        label: category.name
    }));


    const categoryFilterOptions = [
        { value: "", label: categoriesLoading ? "Loading categories..." : "All Categories" },
        ...categoryOptions
    ];


    // Inventory Statistics
    const inStock = products.filter((product) =>
        product.stock > 0
    ).length;

    
    const lowStock = products.filter((product) =>
        product.stock > 0 && product.stock <= 5
    ).length;


    const outOfStock = products.filter((product) =>
        product.stock === 0
    ).length;


    // Product Filters
    const filteredProducts = products.filter((product) => {
        const query = search.toLowerCase().trim();
        const matchesSearch = product.name?.toLowerCase().includes(query) || product.description?.toLowerCase().includes(query);
        const matchesCategory = !selectedCategory || (product.category?._id || product.category) === selectedCategory;
        const matchesStock =
            !stockFilter ||
            (stockFilter === "inStock" && product.stock > 0) ||
            (stockFilter === "lowStock" && product.stock > 0 && product.stock <= 5) ||
            (stockFilter === "outOfStock" && product.stock === 0);

        return matchesSearch && matchesCategory && matchesStock;
    });


    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((currentForm) => ({
            ...currentForm,
            [name]: value
        }));
    };


    // Reset Form
    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
        setError("");
    };


    // Clear Filters
    const clearFilters = () => {
        setSearch("");
        setSelectedCategory("");
        setStockFilter("");
    };


    // Create or Update Product
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.category) {
            setError("Please select a category");
            return;
        }

        const product = {
            ...form,
            name: form.name.trim(),
            description: form.description.trim(),
            price: Number(form.price),
            stock: Number(form.stock)
        };

        const success = editingId ? await handleUpdateProduct(editingId, product) : await handleCreateProduct(product);

        if (success) {
            resetForm();
        }
    };


    // Edit Product
    const handleEdit = (product) => {
        setEditingId(product._id);

        setForm({
            name: product.name,
            description: product.description,
            price: String(product.price),
            category: product.category?._id || product.category,
            stock: String(product.stock),
            imageUrl: product.imageUrl || ""
        });

        setError("");

        formRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };


    // Delete Product
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        const success = await handleDeleteProduct(id);
        
        if (success && editingId === id) {
            resetForm();
        }
    };


    if (loading) {
        return <Loader />
    }


    return (
        <section className="mx-auto max-w-7xl space-y-6 pb-8">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                    Products
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                    Manage your products and store inventory
                </p>
            </div>


            {/* Inventory Statistics */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

                <div className={`${glassClass} p-4 sm:p-5`}>
                    <p className="text-xs text-slate-400">
                        Total Products
                    </p>
                    <p className="mt-2 text-2xl font-bold text-sky-400 sm:text-3xl">
                        {products.length}
                    </p>
                </div>

                <div className={`${glassClass} p-4 sm:p-5`}>
                    <p className="text-xs text-slate-400">
                        In Stock
                    </p>
                    <p className="mt-2 text-2xl font-bold text-emerald-400 sm:text-3xl">
                        {inStock}
                    </p>
                </div>

                <div className={`${glassClass} p-4 sm:p-5`}>
                    <p className="text-xs text-slate-400">
                        Low Stock
                    </p>
                    <p className="mt-2 text-2xl font-bold text-amber-400 sm:text-3xl">
                        {lowStock}
                    </p>
                </div>

                <div className={`${glassClass} p-4 sm:p-5`}>
                    <p className="text-xs text-slate-400">
                        Out of Stock
                    </p>
                    <p className="mt-2 text-2xl font-bold text-red-400 sm:text-3xl">
                        {outOfStock}
                    </p>
                </div>

            </div>


            {/* Product Form */}
            <div
                className={`${glassClass} relative z-40 overflow-visible scroll-mt-4 p-4 sm:p-6`}
                ref={formRef}
            >

                <div className="mb-5 border-b border-white/10 pb-4">
                    <h2 className="text-xl font-semibold text-slate-100">
                        {editingId ? "Edit Product" : "Add Product"}
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        {editingId ? "Update the selected product details" : "Add a new product to your inventory"}
                    </p>
                </div>


                <form className="space-y-5" onSubmit={handleSubmit}>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {/* Product Name */}
                        <div>
                            <label className={labelClass} htmlFor="name">
                                Product Name
                            </label>

                            <input
                                className={inputClass}
                                id="name"
                                name="name"
                                type="text"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter product name"
                                required
                                disabled={submitting}
                            />
                        </div>


                        {/* Category */}
                        <div>
                            <label className={labelClass}>Category</label>
                            <Dropdown
                                options={categoryOptions}
                                value={form.category}
                                onChange={(category) => setForm((currentForm) => ({
                                    ...currentForm,
                                    category
                                }))}
                                placeholder={categoriesLoading ? "Loading categories..." : categoryOptions.length === 0 ? "No categories available" : "Select a category"}
                                disabled={submitting || categoriesLoading || categoryOptions.length === 0}
                                ariaLabel="Product category"
                            />
                        </div>


                        {/* Price */}
                        <div>
                            <label className={labelClass} htmlFor="price">
                                Price (₹)
                            </label>

                            <input
                                className={inputClass}
                                id="price"
                                name="price"
                                type="number"
                                min="0"
                                step="0.01"
                                value={form.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                required
                                disabled={submitting}
                            />
                        </div>

                        {/* Stock */}
                        <div>
                            <label className={labelClass} htmlFor="stock">
                                Stock Quantity
                            </label>

                            <input
                                className={inputClass}
                                id="stock"
                                name="stock"
                                type="number"
                                min="0"
                                step="1"
                                value={form.stock}
                                onChange={handleChange}
                                required
                                disabled={submitting}
                            />
                        </div>

                        {/* Image URL */}
                        <div className="sm:col-span-2">

                            <label className={labelClass} htmlFor="imageUrl">
                                Image URL
                            </label>

                            <input
                                className={inputClass}
                                id="imageUrl"
                                name="imageUrl"
                                type="url"
                                value={form.imageUrl}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                disabled={submitting}
                            />

                            {/* Image Preview */}
                            {form.imageUrl && (
                                <div className="mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-slate-950/20 p-3">

                                    <img
                                        key={form.imageUrl}
                                        src={form.imageUrl}
                                        alt="Product preview"
                                        className="h-20 w-20 rounded-lg bg-white/5 object-contain"
                                        onError={(e) => {
                                            e.currentTarget.style.visibility = "hidden";
                                        }}
                                    />

                                    <p className="text-sm text-slate-400">
                                        Product Image Preview
                                    </p>

                                </div>
                            )}

                        </div>

                        {/* Description */}
                        <div className="sm:col-span-2">

                            <label className={labelClass} htmlFor="description">
                                Description
                            </label>

                            <textarea
                                className={`${inputClass} min-h-24 resize-y`}
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe the product"
                                required
                                disabled={submitting}
                            />

                        </div>

                    </div>

                    {/* Form Buttons */}
                    <div className="flex flex-col gap-3 sm:flex-row">

                        <button
                            className={primaryButton}
                            type="submit"
                            disabled={submitting || categoriesLoading}
                        >
                            {submitting ? "Please wait..." : editingId ? "Update Product" : "Add Product"}
                        </button>

                        {editingId && (
                            <button
                                className={secondaryButton}
                                type="button"
                                onClick={resetForm}
                                disabled={submitting}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                    {error && (
                        <p className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    {categoriesError && (
                        <p className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {categoriesError}
                        </p>
                    )}

                </form>

            </div>


            {/* Product Inventory */}
            <div className={`${glassClass} relative z-30 overflow-visible space-y-4 p-4 sm:p-5`}>

                <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                        <h2 className="text-xl font-semibold text-slate-100">
                            Product Inventory
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Showing {filteredProducts.length} of {products.length} products
                        </p>
                    </div>

                    {(search || selectedCategory || stockFilter) && (
                        <button
                            onClick={clearFilters}
                            className="text-sm font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
                        >
                            Clear Filters
                        </button>
                    )}

                </div>


                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">

                    {/* Search */}
                    <input
                        className={inputClass}
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search products..."
                        aria-label="Search products"
                    />

                    {/* Category Filter */}
                    <Dropdown
                        options={categoryFilterOptions}
                        value={selectedCategory}
                        onChange={setSelectedCategory}
                        disabled={categoriesLoading}
                        ariaLabel="Filter by category"
                    />

                    {/* Stock Filter */}
                    <Dropdown
                        options={stockOptions}
                        value={stockFilter}
                        onChange={setStockFilter}
                        ariaLabel="Filter by stock"
                    />

                </div>

            </div>


            {/* Empty State */}
            {filteredProducts.length === 0 && !error && (
                <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-12 text-center">

                    <h2 className="text-lg font-semibold text-slate-200">
                        No products found
                    </h2>

                    <p className="mt-2 text-sm text-slate-400">
                        {search || selectedCategory || stockFilter
                            ? "Try changing your search or filters."
                            : "Add your first product using the form above."}
                    </p>

                </div>
            )}


            {/* Product Cards */}
            <div className="relative z-0 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">

                {filteredProducts.map((product) => (

                    <div
                        className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg shadow-black/10 transition-all duration-300 hover:border-blue-400/30 hover:shadow-blue-950/30"
                        key={product._id}
                    >

                        {/* Product Image */}
                        <div className="relative h-40 overflow-hidden border-b border-white/10 bg-slate-950/20 sm:h-44">

                            {product.imageUrl ? (
                                <img
                                    className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                                    src={product.imageUrl}
                                    alt={product.name}
                                    loading="lazy"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-sm text-slate-500">
                                    No image available
                                </div>
                            )}

                            {/* Stock Badge */}
                            <span
                                className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-xl
                                    ${product.stock === 0
                                        ? "border-red-400/20 bg-slate-950/80 text-red-400"
                                        : product.stock <= 5
                                            ? "border-amber-400/20 bg-slate-950/80 text-amber-400"
                                            : "border-emerald-400/20 bg-slate-950/80 text-emerald-400"
                                    }`}
                            >
                                {product.stock === 0 ? "Out of stock" : product.stock <= 5 ? "Low stock" : "In stock"}
                            </span>

                        </div>


                        {/* Product Details */}
                        <div className="flex flex-1 flex-col gap-2 p-4">

                            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                                {product.category?.name || categories.find((category) =>
                                    category._id === product.category
                                )?.name || "Uncategorized"}
                            </p>

                            <h2 className="line-clamp-1 wrap-break-word text-base font-semibold text-slate-100">
                                {product.name}
                            </h2>

                            <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
                                {product.description}
                            </p>

                            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">

                                <span className="text-lg font-bold text-slate-50">
                                    {formatCurrency(product.price)}
                                </span>

                                <span className="text-xs text-slate-400">
                                    Stock: {product.stock}
                                </span>

                            </div>


                            {/* Action Buttons */}
                            <div className="mt-2 flex gap-3 border-t border-white/10 pt-3">

                                <button
                                    className="flex-1 rounded-lg border border-blue-400/20 bg-blue-500/10 py-2 text-sm font-medium text-sky-400 transition hover:bg-blue-500/20 disabled:opacity-50 cursor-pointer"
                                    type="button"
                                    onClick={() => handleEdit(product)}
                                    disabled={submitting}
                                >
                                    Edit
                                </button>

                                <button
                                    className="flex-1 rounded-lg border border-red-400/20 bg-red-500/5 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/15 disabled:opacity-50 cursor-pointer"
                                    type="button"
                                    onClick={() => handleDelete(product._id)}
                                    disabled={submitting}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default AdminProducts;