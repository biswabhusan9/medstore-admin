import { Link, useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SlideTable from "./SlideTable";
import { useEffect, useState } from "react";
import loaderVideo from "../../assets/Loading4.webm";
import {useUserRole} from "../../hooks/useUserRole";

const Slides = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const {role} = useUserRole();

  // FIX: Only show toast if coming back from navigation (not refresh)
  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message);

      // clear message after showing (prevents showing on refresh)
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  //Show loader until images are loaded
  useEffect(() => {
    setLoading(true); // reset every refresh

    const images = document.querySelectorAll("img");
    let loadedCount = 0;

    if (images.length === 0) {
      setLoading(false);
      return;
    }

    images.forEach((img) => {
      if (img.complete) {
        loadedCount++;
        if (loadedCount === images.length) setLoading(false);
      } else {
        img.onload = () => {
          loadedCount++;
          if (loadedCount === images.length) setLoading(false);
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === images.length) setLoading(false);
        };
      }
    });
  }, []);

  return (
    <div className="p-6 relative">
      {/* Loader Overlay */}
      {loading && (
        <div className="flex justify-center items-center py-10">
        <video autoPlay loop muted className="w-20 h-20">
          <source src="/src/assets/Loading4.webm" type="video/webm" />
        </video>
      </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Slider Banners</h2>
        <button
        onClick={() => {
          if (role !== "super-admin") {
            toast.warn("🚫 Only admin can add slides");
            return;
          }
          navigate("/slides/new");
        }}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Add Slide
      </button>
      </div>

      {/* Table */}
      <SlideTable role={role}/>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Slides;
