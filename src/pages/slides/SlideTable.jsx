import { useState, useEffect } from "react";
import { getSlides, deleteSlide } from "./slideService";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";

const ITEMS_PER_PAGE = 3;

const SlideTable = ({ role }) => { // ✅ role passed from Slides
  const [slides, setSlides] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true); // ✅ new loader state
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true); // show loader while fetching
    const unsub = getSlides((data) => {
      setSlides(data);
      setLoading(false); // hide loader when data arrives
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    if (!role || (role !== "admin" && role !== "super-admin")) {
      toast.warn("🚫 Only admin can delete slides");
      return;
    }

    if (slides.length === 1) {
      toast.error("At least one slide must remain!");
      return;
    }
    try {
      await deleteSlide(id);
      toast.success("Slide deleted!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete");
    }
  };

  const handleEdit = (slideId) => {
    if(!role || (role !== "admin" && role !== "super-admin")) {
      toast.warn("🚫 Only admin can edit slides");
      return;
    }
    navigate(`/slides/${slideId}/edit`);
  };

  // Pagination
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedSlides = slides.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(slides.length / ITEMS_PER_PAGE);

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {loading ? (
        // ✅ Loader UI
        <div className="flex justify-center items-center py-10">
        <video autoPlay loop muted className="w-20 h-20">
          <source src="/src/assets/Loading4.webm" type="video/webm" />
        </video>
      </div>
      ) : (
        <>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2 text-left">Image</th>
                <th className="py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedSlides.map((slide) => (
                <tr key={slide.id} className="border-b">
                  <td className="py-3">
                    <div className="w-40 h-28 border rounded-lg overflow-hidden">
                      <img
                        src={slide.imageUrl}
                        alt="slide"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => handleEdit(slide.id)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(slide.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {slides.length === 0 && (
                <tr>
                  <td colSpan={2} className="text-center py-4 text-gray-500">
                    No slides found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-4 gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    page === i + 1
                      ? "bg-blue-600 text-white"
                      : "border text-gray-600"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SlideTable;
