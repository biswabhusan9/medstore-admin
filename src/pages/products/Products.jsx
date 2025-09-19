import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";
import { db } from "../../firebase";
import DataTable from "../../components/datatable/Datatable";
import { toast, ToastContainer } from "react-toastify";
import { useUserRole } from "../../hooks/useUserRole"; // 👈 import hook

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { role, loading } = useUserRole();

  const fetchProducts = async () => {
    const snap = await getDocs(collection(db, "medicine"));
    const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setProducts(arr);
    setFiltered(arr);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ show toast if navigate passed a message (like after edit/add)
  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message, {
        position: "top-right",
        autoClose: 3000,
      });
      // navigate(location.pathname, { replace: true });
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  useEffect(() => {
    const q = search.trim().toLowerCase();
    setFiltered(
      products.filter((p) => (p.name || "").toLowerCase().includes(q))
    );
  }, [search, products]);

  const handleDelete = async (product) => {
    if (role !== "super-admin") {
      toast.warn("🚫 Only admin can delete products");
      return;
    }
    await deleteDoc(doc(db, "medicine", product.id));
    setProducts((prev) => prev.filter((p) => p.id !== product.id));
    toast.success("Product deleted successfully ✅");
  };

  const handleBulkDelete = async () => {
    if (role !== "super-admin") {
      toast.warn("🚫 Only admin can bulk delete");
      return;
    }
    try {
      await Promise.all(
        selected.map((id) => deleteDoc(doc(db, "medicine", id)))
      );
      setProducts((prev) => prev.filter((p) => !selected.includes(p.id)));
      setSelected([]);
      toast.success("Selected products deleted ✅");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete selected products ❌");
    }
  };

  const handleEdit = (product) => {
    if (role !== "super-admin") {
      toast.warn("🚫 Only admin can edit products");
      return;
    }
    navigate(`/products/${product.id}/edit`, { state: { product } });
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-4">
      <ToastContainer theme="colored" position="top-right" autoClose={3000} />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 mt-7">
        <h1 className="text-xl sm:text-2xl font-semibold">Products</h1>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto sm:items-center">
          {selected.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="w-full sm:w-auto bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Delete Selected ({selected.length})
            </button>
          )}

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <button
            onClick={() => {
              if (role !== "super-admin") {
                toast.warn("🚫 Only admin can add products");
                return;
              }
              navigate("/products/new");
            }}
            className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Add Product
          </button>
        </div>
      </div>

      <DataTable
        data={filtered}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onSelectionChange={setSelected}
      />
    </div>
  );
};

export default Products;
