import { useState, useRef } from "react";
import { useCategory } from "../../hooks/useCategory.js";
import { glassClass, inputClass } from "../../components/Styles.jsx";



const AdminCategories = () => {
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const formRef = useRef(null);
    const {
        categories,
        loading,
        error,
        setError,
        submitting,
        handleCreateCategory,
        handleUpdateCategory,
        handleDeleteCategory
    } = useCategory();


    // Create or Update Category
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!name.trim()) return;

        const success = editingId
            ? await handleUpdateCategory(editingId, { name: name.trim() })
            : await handleCreateCategory({ name: name.trim() });

        if (success) {
            setName("");
            setEditingId(null);
        }
    };


    // Edit Category
    const handleEdit = (category) => {
        setEditingId(category._id);
        setName(category.name);
        setError("");

        formRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };


    // Cancel Editing
    const handleCancel = () => {
        setEditingId(null);
        setName("");
        setError("");
    };


    // Delete Category
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmDelete) return;

        const success = await handleDeleteCategory(id);

        if (success && editingId === id) {
            handleCancel();
        }
    };


    // Search Categories
    const filteredCategories = categories.filter((category) =>
        category.name?.toLowerCase().includes(search.toLowerCase().trim())
    );


    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="animate-pulse text-sm font-medium text-sky-400">
                    Loading categories...
                </p>
            </div>
        );
    }


    return (
        <section className="mx-auto max-w-7xl space-y-6 pb-8">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                    Categories
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                    Organize and manage your product categories
                </p>
            </div>


            {/* Statistics */}
            <div className="grid grid-cols-2 gap-3">

                <div className={`${glassClass} p-4 sm:p-5`}>

                    <p className="text-xs text-slate-400">
                        Total Categories
                    </p>

                    <p className="mt-2 text-2xl font-bold text-sky-400 sm:text-3xl">
                        {categories.length}
                    </p>

                </div>

                <div className={`${glassClass} p-4 sm:p-5`}>

                    <p className="text-xs text-slate-400">
                        Matching Categories
                    </p>

                    <p className="mt-2 text-2xl font-bold text-indigo-400 sm:text-3xl">
                        {filteredCategories.length}
                    </p>

                </div>

            </div>


            {/* Category Form */}
            <div
                ref={formRef}
                className={`${glassClass} scroll-mt-4 p-4 sm:p-6`}
            >

                <div className="mb-5 border-b border-white/10 pb-4">

                    <h2 className="text-xl font-semibold text-slate-100">
                        {editingId ? "Edit Category" : "Add Category"}
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        {editingId
                            ? "Update the selected category"
                            : "Create a category to organize your products"
                        }
                    </p>

                </div>


                <form
                    className="flex flex-col gap-3 sm:flex-row sm:items-end"
                    onSubmit={handleSubmit}
                >

                    <div className="min-w-0 flex-1">

                        <label
                            htmlFor="categoryName"
                            className="mb-2 block text-sm font-medium text-slate-300"
                        >
                            Category Name
                        </label>

                        <input
                            className={inputClass}
                            id="categoryName"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Enter category name"
                            required
                            disabled={submitting}
                        />

                    </div>

                    <button
                        className="shrink-0 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? "Please wait..."
                            : editingId
                                ? "Update Category"
                                : "Add Category"
                        }
                    </button>

                    {editingId && (
                        <button
                            className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 disabled:opacity-50 cursor-pointer"
                            type="button"
                            onClick={handleCancel}
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                    )}

                </form>

                {error && (
                    <p className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        {error}
                    </p>
                )}

            </div>


            {/* Category List */}
            <div className={`${glassClass} overflow-hidden`}>

                {/* List Header */}
                <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

                    <div>
                        <h2 className="text-xl font-semibold text-slate-100">
                            Category List
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Showing {filteredCategories.length} of {categories.length} categories
                        </p>
                    </div>

                    <div className="w-full sm:w-64">

                        <input
                            className={inputClass}
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search categories..."
                            aria-label="Search categories"
                        />

                    </div>

                </div>


                {/* Empty State */}
                {filteredCategories.length === 0 ? (

                    <div className="px-4 py-14 text-center">

                        <h2 className="text-lg font-semibold text-slate-200">
                            No categories found
                        </h2>

                        <p className="mt-2 text-sm text-slate-400">
                            {search
                                ? "Try a different search term."
                                : "Create your first category using the form above."}
                        </p>

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="mt-4 text-sm font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
                            >
                                Clear Search
                            </button>
                        )}

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-140 text-left">

                            <thead className="border-b border-white/10 bg-slate-950/20 text-xs uppercase tracking-wider text-slate-400">

                                <tr>
                                    <th className="px-5 py-4 font-medium">#</th>
                                    <th className="px-5 py-4 font-medium">Category</th>
                                    <th className="px-5 py-4 font-medium">Created</th>
                                    <th className="px-5 py-4 text-right font-medium">Actions</th>
                                </tr>

                            </thead>

                            <tbody className="divide-y divide-white/10">

                                {filteredCategories.map((category, index) => (

                                    <tr
                                        key={category._id}
                                        className="transition-colors hover:bg-white/5"
                                    >

                                        {/* Serial Number */}
                                        <td className="px-5 py-3 text-sm text-slate-500">
                                            {index + 1}
                                        </td>

                                        {/* Category Name */}
                                        <td className="px-5 py-3">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-sm font-semibold text-sky-400">
                                                    {category.name?.charAt(0).toUpperCase()}
                                                </div>

                                                <p className="font-medium text-slate-100">
                                                    {category.name}
                                                </p>

                                            </div>

                                        </td>

                                        {/* Created Date */}
                                        <td className="whitespace-nowrap px-5 py-3 text-sm text-slate-400">
                                            {category.createdAt
                                                ? new Date(category.createdAt).toLocaleDateString("en-IN")
                                                : "-"
                                            }
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-3">

                                            <div className="flex justify-end gap-2">

                                                <button
                                                    className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium text-sky-400 transition hover:bg-blue-500/20 disabled:opacity-50 cursor-pointer"
                                                    type="button"
                                                    onClick={() => handleEdit(category)}
                                                    disabled={submitting}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="rounded-lg border border-red-400/20 bg-red-500/5 px-4 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/15 disabled:opacity-50 cursor-pointer"
                                                    type="button"
                                                    onClick={() => handleDelete(category._id)}
                                                    disabled={submitting}
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </section>
    );
};

export default AdminCategories;