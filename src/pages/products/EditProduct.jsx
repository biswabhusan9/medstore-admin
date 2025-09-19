import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { db } from "../../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
// import { toast,ToastContainer} from "react-toastify";


const EditProduct = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    description: "",
    price: "",
    stock: "",
    imageUrl: "",
  });

  useEffect(() => {
    const stateProduct = location.state?.product;
    if (stateProduct) {
      setForm(stateProduct);
    } else if (id) {
      const fetchData = async () => {
        const snap = await getDoc(doc(db, "medicine", id));
        if (snap.exists()) {
          setForm(snap.data());
        }
      };
      fetchData();
    }
  }, [id, location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateDoc(doc(db, "medicine", id), {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    });
    // toast.success("Product updated successfully ✨");
    // navigate("/products");
    navigate("/products", { state: { message: "Product updated successfully! ✨" } });
  };

  return (
    <div className="flex-1 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-semibold mb-6">Edit Product</h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block mb-1 font-medium">Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div className="flex-1">
              <label className="block mb-1 font-medium">Quantity</label>
              <input
                type="text"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="e.g. 20 tablets / 120 ml"
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              rows="3"
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">Price</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Stock</label>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium">Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="w-full sm:w-auto bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      {/* <ToastContainer theme="colored" position="top-right" autoClose={3000} /> */}

    </div>
  );
};

export default EditProduct;
