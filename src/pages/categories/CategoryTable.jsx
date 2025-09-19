import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCategories, deleteCategory } from "./categoryService";
import { toast } from "react-toastify";
import { Pencil, Trash2 } from "lucide-react";
const ITEMS_PER_PAGE = 4; // as requested

const CategoryTable = ({ role }) => {  // ⭐ accept role
    const [categories, setCategories] = useState([]);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const unsub = getCategories(setCategories);
        return () => unsub();
    }, []);

    const handleDelete = async (id) => {
        if (!role || (role !== "admin" && role !== "super-admin")) {
            toast.warn("🚫 Only admin can delete categories");
            return;
        }
        try {
            await deleteCategory(id);
            toast.success('Category deleted');
        } catch (err) {
            console.error(err);
            toast.error('Failed to delete category');
        }
    };

    // pagination
    const start = (page - 1) * ITEMS_PER_PAGE;
    const paginated = categories.slice(start, start + ITEMS_PER_PAGE);
    const totalPages = Math.max(1, Math.ceil(categories.length / ITEMS_PER_PAGE));

    return (
        <div className="bg-white shadow rounded p-4">
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead>
                        <tr className="border-b">
                            <th className="py-2 text-left">Image</th>
                            <th className="py-2 text-left">Category</th>
                            <th className="py-2 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginated.map(cat => (
                            <tr key={cat.id} className="border-b">
                                <td className="py-3">
                                    <div className="w-24 h-16 border rounded overflow-hidden">
                                        <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
                                    </div>
                                </td>
                                <td className="py-3">{cat.name}</td>
                                <td className="py-3 text-center">
                                    <div className="flex justify-center gap-3">
                                        {/* ⭐ Restrict Edit */}
                                        {role === "admin" || role === "super-admin" ? (
                                            <Link
                                                to={`/categories/${cat.id}/edit`}
                                                className="text-blue-500 hover:text-blue-700"
                                            >
                                                <Pencil size={18} />
                                            </Link>
                                        ) : (
                                            <button
                                                onClick={() => toast.warn("🚫 Only admin can edit categories")}
                                                className="text-blue-400 cursor-not-allowed"
                                            >
                                                <Pencil size={18} />
                                            </button>
                                        )}

                                        {/* ⭐ Restrict Delete */}
                                        <button
                                            onClick={() => handleDelete(cat.id)}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {categories.length === 0 && (
                            <tr>
                                <td colSpan={3} className="text-center py-6 text-gray-500">No categories yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* pagination controls */}
            {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-4">
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-blue-600 text-white' : 'border'}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryTable;
