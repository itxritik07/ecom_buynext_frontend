import { useEffect, useState, useRef } from "react";
import Dropdown from "../../components/Dropdown.jsx";
import { deleteUser, getAllUsers, updateUser } from "../../services/admin.api.js";
import { glassClass, inputClass, labelClass } from "../../components/Styles.jsx";


const emptyForm = {
    username: "",
    phone: "",
    email: "",
    role: "user"
};


// Role Filter Options
const roleFilterOptions = [
    { value: "", label: "All Roles" },
    { value: "admin", label: "Administrators" },
    { value: "user", label: "Customers" }
];


const AdminUsers = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const formRef = useRef(null);


    // Fetch Users
    const fetchUsers = async () => {
        try {
            setError("");

            const data = await getAllUsers();

            setUsers(data.users || []);

            return true;
        }
        catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Failed to fetch users"
            );

            return false;
        }
        finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchUsers();
    }, []);


    // Refresh Users
    const handleRefresh = async () => {
        setLoading(true);
        await fetchUsers();
    };


    // User Statistics
    const totalAdmins = users.filter(
        (selectedUser) => selectedUser.role === "admin"
    ).length;


    const totalCustomers = users.filter(
        (selectedUser) => selectedUser.role === "user"
    ).length;


    // Handle Input Changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value
        }));
    };


    // Reset Form
    const resetForm = () => {
        setEditingId(null);
        setForm(emptyForm);
        setError("");
    };


    // Edit User
    const handleEdit = (selectedUser) => {
        setEditingId(selectedUser._id);

        setForm({
            username: selectedUser.username || "",
            phone: String(selectedUser.phone || ""),
            email: selectedUser.email || "",
            role: selectedUser.role || "user"
        });

        setError("");
    };


    // Scroll to Edit Form
    useEffect(() => {
        if (editingId) {
            formRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }, [editingId]);


    // Update User
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!editingId) return;

        setSubmitting(true);
        setError("");

        try {
            await updateUser(editingId, {
                ...form,
                username: form.username.trim(),
                email: form.email.trim(),
                phone: Number(form.phone)
            });

            const refreshed = await fetchUsers();

            if (refreshed) {
                resetForm();
            } else {
                setEditingId(null);
                setForm(emptyForm);
            }
        }
        catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Failed to update user"
            );
        }
        finally {
            setSubmitting(false);
        }
    };


    // Delete User
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            await deleteUser(id);

            const refreshed = await fetchUsers();

            if (editingId === id) {
                setEditingId(null);
                setForm(emptyForm);

                if (refreshed) {
                    setError("");
                }
            }
        }
        catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Failed to delete user"
            );
        }
        finally {
            setSubmitting(false);
        }
    };


    // Search and Filter Users
    const filteredUsers = users.filter((selectedUser) => {

        const query = search.toLowerCase().trim();

        const matchesSearch = [
            selectedUser.username,
            selectedUser.email,
            selectedUser.phone,
            selectedUser.role
        ].some((value) =>
            String(value || "").toLowerCase().includes(query)
        );

        const matchesRole =
            !roleFilter || selectedUser.role === roleFilter;

        return matchesSearch && matchesRole;
    });


    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="animate-pulse text-sm font-medium text-sky-400">
                    Loading users...
                </p>
            </div>
        );
    }


    return (
        <section className="mx-auto max-w-7xl space-y-6 pb-8">

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                        Users
                    </h1>

                    <p className="mt-1 text-sm text-slate-400">
                        Manage registered accounts and user roles
                    </p>
                </div>

                <button
                    onClick={handleRefresh}
                    disabled={submitting}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-md transition hover:border-sky-400/30 hover:bg-white/10 hover:text-sky-400 disabled:opacity-50 cursor-pointer"
                >
                    Refresh Users
                </button>

            </div>


            {/* User Statistics */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div className={`${glassClass} p-4 sm:p-5`}>

                    <p className="text-xs text-slate-400">
                        Total Users
                    </p>

                    <p className="mt-2 text-3xl font-bold text-sky-400">
                        {users.length}
                    </p>

                </div>

                <div className={`${glassClass} p-4 sm:p-5`}>

                    <p className="text-xs text-slate-400">
                        Administrators
                    </p>

                    <p className="mt-2 text-3xl font-bold text-indigo-400">
                        {totalAdmins}
                    </p>

                </div>

                <div className={`${glassClass} p-4 sm:p-5`}>

                    <p className="text-xs text-slate-400">
                        Customers
                    </p>

                    <p className="mt-2 text-3xl font-bold text-emerald-400">
                        {totalCustomers}
                    </p>

                </div>

            </div>


            {/* Edit User Form */}
            {editingId && (

                <div
                    ref={formRef}
                    className={`${glassClass} scroll-mt-4 p-4 sm:p-6`}
                >

                    <div className="mb-5 border-b border-white/10 pb-4">

                        <h2 className="text-xl font-semibold text-slate-100">
                            Edit User
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Update account details and permissions
                        </p>

                    </div>


                    <form className="space-y-5" onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            {/* Username */}
                            <div>

                                <label className={labelClass} htmlFor="username">
                                    Username
                                </label>

                                <input
                                    className={inputClass}
                                    id="username"
                                    name="username"
                                    value={form.username}
                                    onChange={handleChange}
                                    required
                                    disabled={submitting}
                                />

                            </div>


                            {/* Phone */}
                            <div>

                                <label className={labelClass} htmlFor="phone">
                                    Phone
                                </label>

                                <input
                                    className={inputClass}
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    inputMode="numeric"
                                    pattern="[0-9]+"
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                    disabled={submitting}
                                />

                            </div>


                            {/* Email */}
                            <div>

                                <label className={labelClass} htmlFor="email">
                                    Email
                                </label>

                                <input
                                    className={inputClass}
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    disabled={submitting}
                                />

                            </div>


                            {/* Role */}
                            <div>

                                <label className={labelClass} htmlFor="role">
                                    Role
                                </label>

                                <select
                                    className={inputClass}
                                    id="role"
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    disabled={submitting}
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>

                            </div>

                        </div>


                        {/* Admin Permission Notice */}
                        {form.role === "admin" && (
                            <p className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs leading-relaxed text-amber-300">
                                Administrator accounts have access to store management.
                                Assign this role only to trusted users.
                            </p>
                        )}


                        {/* Form Buttons */}
                        <div className="flex flex-col gap-3 sm:flex-row">

                            <button
                                className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                type="submit"
                                disabled={submitting}
                            >
                                {submitting ? "Please wait..." : "Update User"}
                            </button>

                            <button
                                className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50 cursor-pointer"
                                type="button"
                                onClick={resetForm}
                                disabled={submitting}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}


            {/* Error Message */}
            {error && (
                <p className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                </p>
            )}


            {/* User Accounts */}
            <div className={`${glassClass} relative z-30 overflow-visible`}>

                {/* Table Header and Filters */}
                <div className="relative z-40 space-y-4 border-b border-white/10 p-4 sm:p-5">

                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <div>

                            <h2 className="text-xl font-semibold text-slate-100">
                                User Accounts
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Showing {filteredUsers.length} of {users.length} users
                            </p>

                        </div>

                        {(search || roleFilter) && (
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setRoleFilter("");
                                }}
                                className="text-sm font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
                            >
                                Clear Filters
                            </button>
                        )}

                    </div>


                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Search */}
                        <input
                            className={inputClass}
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search username, email or phone..."
                            aria-label="Search users"
                        />

                        {/* Role Filter */}
                        <Dropdown
                            options={roleFilterOptions}
                            value={roleFilter}
                            onChange={setRoleFilter}
                            ariaLabel="Filter by role"
                        />

                    </div>

                </div>


                {/* Empty State */}
                {filteredUsers.length === 0 ? (

                    <div className="px-4 py-14 text-center">

                        <h2 className="text-lg font-semibold text-slate-200">
                            No users found
                        </h2>

                        <p className="mt-2 text-sm text-slate-400">
                            {search || roleFilter
                                ? "Try changing your search or role filter."
                                : "Registered users will appear here."
                            }
                        </p>

                    </div>

                ) : (

                    <div className="relative z-0 overflow-x-auto rounded-b-2xl">

                        <table className="w-full min-w-180 text-left">

                            <thead className="border-b border-white/10 bg-slate-950/20 text-xs uppercase tracking-wider text-slate-400">

                                <tr>
                                    <th className="px-5 py-4 font-medium">User</th>
                                    <th className="px-5 py-4 font-medium">Phone</th>
                                    <th className="px-5 py-4 font-medium">Role</th>
                                    <th className="px-5 py-4 text-right font-medium">Actions</th>
                                </tr>

                            </thead>


                            <tbody className="divide-y divide-white/10">

                                {filteredUsers.map((selectedUser) => (

                                    <tr
                                        className="transition-colors hover:bg-white/5"
                                        key={selectedUser._id}
                                    >

                                        {/* User Profile */}
                                        <td className="px-5 py-4">

                                            <div className="flex items-center gap-3">

                                                <div
                                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-semibold
                                                        ${selectedUser.role === "admin"
                                                            ? "border-indigo-400/20 bg-indigo-500/10 text-indigo-300"
                                                            : "border-blue-400/20 bg-blue-500/10 text-sky-400"
                                                        }`}
                                                >
                                                    {selectedUser.username?.charAt(0).toUpperCase() || "U"}
                                                </div>

                                                <div className="min-w-0">

                                                    <p className="font-medium text-slate-100">
                                                        {selectedUser.username}
                                                    </p>

                                                    <p className="mt-1 break-all text-xs text-slate-400">
                                                        {selectedUser.email}
                                                    </p>

                                                </div>

                                            </div>

                                        </td>


                                        {/* Phone */}
                                        <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-300">
                                            {selectedUser.phone || "-"}
                                        </td>


                                        {/* Role Badge */}
                                        <td className="px-5 py-4">

                                            <span
                                                className={`rounded-full border px-3 py-1 text-xs font-medium capitalize
                                                    ${selectedUser.role === "admin"
                                                        ? "border-indigo-400/20 bg-indigo-500/10 text-indigo-300"
                                                        : "border-emerald-400/20 bg-emerald-500/10 text-emerald-400"
                                                    }`}
                                            >
                                                {selectedUser.role}
                                            </span>

                                        </td>


                                        {/* Actions */}
                                        <td className="px-5 py-4">

                                            <div className="flex justify-end gap-2">

                                                <button
                                                    className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium text-sky-400 transition hover:bg-blue-500/20 disabled:opacity-50 cursor-pointer"
                                                    type="button"
                                                    onClick={() => handleEdit(selectedUser)}
                                                    disabled={submitting}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="rounded-lg border border-red-400/20 bg-red-500/5 px-4 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/15 disabled:opacity-50 cursor-pointer"
                                                    type="button"
                                                    onClick={() => handleDelete(selectedUser._id)}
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

export default AdminUsers;