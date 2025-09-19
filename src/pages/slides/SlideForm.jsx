import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addSlide, getSlide, updateSlide } from "./slideService";
import { toast } from "react-toastify";


const SlideForm = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams(); // If editing

  useEffect(() => {
    const fetchSlide = async () => {
      if (id) {
        const data = await getSlide(id);
        if (data) setImageUrl(data.imageUrl || "");
      }
    };
    fetchSlide();
  }, [id]);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!imageUrl.trim()) {
    toast.error("Image URL is required!");  // 👈 Validation toast
    return;
  }

  try {
    setLoading(true);

    if (id) {
      await updateSlide(id, { imageUrl });
      // ✅ Pass message to Slides page
      navigate("/slides", { state: { message: "Slide updated successfully!" } });
    } else {
      await addSlide({ imageUrl });
      // ✅ Pass message to Slides page
      navigate("/slides", { state: { message: "Slide added successfully!" } });
    }
  } catch (err) {
    console.error(err);
    toast.error("Failed to save slide!");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="p-6">
      <div className="bg-white shadow-lg rounded-lg p-5 max-w-lg mx-auto">
        <h3 className="text-lg font-medium mb-4">
          {id ? "Edit Slide" : "Add New Slide"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image URL */}
          <div>
            <label className="block mb-1 text-sm font-medium">Image URL</label>
            <input
              type="text"
              className="border w-full px-3 py-2 rounded-lg text-sm"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste image link..."
            />
          </div>

          {/* Preview */}
          {imageUrl && (
            <div className="w-40 h-28 border rounded-lg overflow-hidden bg-gray-50">
              <img
                src={imageUrl}
                alt="Preview"
                className="object-cover w-full h-full"
              />
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => navigate("/slides")}
              className="px-4 py-2 border rounded-lg text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
            >
              {loading ? "Saving..." : id ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SlideForm;
