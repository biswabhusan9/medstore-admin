import { Link, useLocation } from "react-router-dom";
import CategoryTable from "./CategoryTable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { useUserRole } from "../../hooks/useUserRole"; // ⭐ added
import loaderVideo from "../../assets/Loading4.webm";   // ⭐ added

const Categories = () => {
  const location = useLocation();
  const { role, loading } = useUserRole(); // ⭐ added

  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message);
    }
  }, [location.state]);

  // ⭐ show loader while checking role
  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <video autoPlay loop muted className="w-20 h-20">
          <source src={loaderVideo} type="video/webm" />
        </video>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold">Categories</h2>

        {/* ⭐ Restrict Add Category */}
        <Link
          to={
            role === "admin" || role === "super-admin"
              ? "/categories/new"
              : "#"
          }
          onClick={(e) => {
            if (role !== "admin" && role !== "super-admin") {
              e.preventDefault();
              toast.warn("🚫 Only admin can add categories");
            }
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 w-full sm:w-auto text-center"
        >
          Add Category
        </Link>
      </div>

      {/* pass role to table */}
      <CategoryTable role={role} /> {/* ⭐ updated */}

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Categories;
