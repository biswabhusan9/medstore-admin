import React, { useState, useEffect } from "react";
import { Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";


const DataTable = ({ data, onEdit, onDelete, onSelectionChange }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const navigate = useNavigate();

  const [selectedItems, setSelectedItems] = useState([]);

  const totalPages = Math.ceil(data.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    onSelectionChange?.(selectedItems);
  }, [selectedItems, onSelectionChange]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = currentItems.map((item) => item.id || item.name);
      setSelectedItems((prev) => Array.from(new Set([...prev, ...allIds])));
    } else {
      const remaining = selectedItems.filter(
        (id) => !currentItems.map((i) => i.id || i.name).includes(id)
      );
      setSelectedItems(remaining);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };

  return (
    <div className="mt-4">
      {/* ✅ Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full min-w-full table-auto border border-gray-200 shadow-sm rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">
                <input
                  type="checkbox"
                  checked={
                    currentItems.length > 0 &&
                    currentItems.every((item) =>
                      selectedItems.includes(item.id || item.name)
                    )
                  }
                  onChange={handleSelectAll}
                />
              </th>
              <th className="px-4 py-2 text-left">Image</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-left">Description</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Stock</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((product) => (
              <tr key={product.id || product.name} className="border-t">
                <td className="px-4 py-2">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(product.id || product.name)}
                    onChange={() => handleSelectRow(product.id || product.name)}
                  />
                </td>
                <td className="px-4 py-2">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-8 w-8 object-cover rounded"
                  />
                </td>
                <td className="px-4 py-2">{product.name}</td>
                <td className="px-4 py-2">{product.category}</td>
                <td className="px-4 py-2 truncate max-w-[240px]">
                  {product.description}
                </td>
                <td className="px-4 py-2">₹{product.price}</td>
                <td className="px-4 py-2">{product.stock}</td>
                <td className="px-4 py-2 space-x-3 flex items-center">
                  <button
  onClick={() => onEdit?.(product)}   // 👈 correct, uses handler
  className="p-2 rounded-full bg-green-50 hover:bg-green-100"
>
  <Edit className="w-5 h-5 text-green-600" />
</button>
 
                  <button
                    onClick={() => onDelete?.(product)}
                    className="p-2 rounded-full bg-red-50 hover:bg-red-100 hover:shadow-md transition"
                  >
                    <Trash2 className="w-5 h-5 text-red-600 hover:scale-110 transition-transform" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Mobile Cards */}
      <div className="grid gap-4 md:hidden">
        {currentItems.map((product) => (
          <div
            key={product.id || product.name}
            className="border rounded-lg p-4 shadow-sm bg-white"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(product.id || product.name)}
                  onChange={() => handleSelectRow(product.id || product.name)}
                />
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-12 w-12 object-cover rounded"
                />
                <div>
                  <div className="font-semibold">{product.name}</div>
                  <div className="text-sm text-gray-600">
                    {product.category}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2 line-clamp-2">
              {product.description}
            </p>
            <div className="flex justify-between items-center">
              <span className="font-bold text-indigo-600">₹{product.price}</span>
              <span className="text-sm">Stock: {product.stock}</span>
            </div>
            <div className="flex gap-3 mt-3">
              {/* <button
                onClick={() => navigate(`/products/${product.id}/edit`)}
                className="flex-1 px-3 py-2 text-sm rounded-md bg-green-100 text-green-700"
              >
                Edit
              </button> */}
              <button
                onClick={() => onEdit?.(product)}
                className="p-2 rounded-full bg-green-50 hover:bg-green-100"
              >
                <Edit className="w-5 h-5 text-green-600" />
              </button>

              <button
                onClick={() => onDelete?.(product)}
                className="flex-1 px-3 py-2 text-sm rounded-md bg-red-100 text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Pagination */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={goToPrevPage}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Prev
        </button>

        <span className="text-sm font-medium text-gray-700">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
