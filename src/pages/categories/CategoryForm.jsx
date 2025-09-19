import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addCategory, getCategory, updateCategory } from "./categoryService";
import { toast } from "react-toastify";
import { useUserRole } from "../../hooks/useUserRole"; // ⭐ added
import loaderVideo from "../../assets/Loading4.webm";   // ⭐ added

const CategoryForm = () => {
    const [name, setName] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams(); // if present -> edit

    const { role, loading: roleLoading } = useUserRole(); // ⭐ added

    useEffect(() => {
        const load = async () => {
            if (id) {
                const data = await getCategory(id);
                if (data) {
                    setName(data.name || "");
                    setImageUrl(data.imageUrl || "");
                }
            }
        };
        load();
    }, [id]);

    // ⭐ Block unauthorized users
    if (roleLoading) {
        return (
            <div className="flex justify-center items-center py-10">
                <video autoPlay loop muted className="w-20 h-20">
                    <source src={loaderVideo} type="video/webm" />
                </video>
            </div>
        );
    }
    if (role !== "admin" && role !== "super-admin") {
        return (
            <div className="p-6 text-center text-red-500">
                🚫 You are not allowed to {id ? "edit" : "add"} categories
            </div>
        );
    }

    const isValidUrl = (value) => {
        try {
            const url = new URL(value);
            return url.protocol === "http:" || url.protocol === "https:";
        } catch (e) {
            return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const cleanedName = (name || "").trim();
        const cleanedImage = (imageUrl || "").trim();

        if (!cleanedName) {
            toast.error("Category name is required");
            return;
        }
        if (!cleanedImage) {
            toast.error("Image URL is required");
            return;
        }
        if (!isValidUrl(cleanedImage)) {
            toast.error("Please provide a valid HTTP/HTTPS image URL");
            return;
        }

        try {
            setLoading(true);
            if (id) {
                await updateCategory(id, { name: cleanedName, imageUrl: cleanedImage });
                navigate("/categories", { state: { message: "Category updated successfully!" } });
            } else {
                await addCategory({ name: cleanedName, imageUrl: cleanedImage });
                navigate("/categories", { state: { message: "Category added successfully!" } });
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to save category");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <div className="bg-white shadow rounded-lg p-6 max-w-xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4">{id ? "Edit Category" : "Add Category"}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Category Name</label>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border px-3 py-2 rounded-md"
                            placeholder="e.g. Pain Relief"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Image URL</label>
                        <input
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full border px-3 py-2 rounded-md"
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>
                    {imageUrl && (
                        <div className="mt-2">
                            <div className="w-32 h-20 border rounded-md overflow-hidden bg-gray-50">
                                <img src={imageUrl} alt="preview" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    )}
                    <div className="flex gap-2 justify-end mt-4">
                        <button type="button" onClick={() => navigate('/categories')} className="px-4 py-2 border rounded">Cancel</button>
                        <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                            {loading ? 'Saving...' : id ? 'Update' : 'Add'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default CategoryForm;
