import React, { useState, useEffect } from "react";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db, auth } from "../../firebase";
import { toast } from "react-toastify";
import { signOut } from "firebase/auth";

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch user data from Firestore
  useEffect(() => {
    const fetchUser = async () => {
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      const ref = doc(db, "users", uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setUserData({ uid, ...data });
        setForm({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
        });
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    if (!userData) return;
    setSaving(true);
    try {
      const ref = doc(db, "users", userData.uid);
      await updateDoc(ref, {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
      });

      // Update local state immediately
      const updatedUser = { ...userData, ...form };
      setUserData(updatedUser);

      toast.success("Profile updated successfully ✅");
      setEditing(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile ❌");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    toast.success("Logged out successfully ✅");
  };

  if (!userData) {
    return <p className="p-6">Loading profile...</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Side - Card */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
          {/* Avatar */}
          <img
            src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDRxkIyitXb_MFEFrtxFQGt7nfPoT4LrgH-g&s"} // Always show placeholder
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover mb-4 border"
          />

          {/* Name */}
          <h3 className="text-lg font-semibold">
            {userData.firstName || "No Name"} {userData.lastName || ""}
          </h3>

          {/* Email */}
          <p className="text-gray-600 text-sm truncate w-full">
            {userData.email}
          </p>

          {/* Phone */}
          <p className="text-gray-500 text-sm mt-1">
            {userData.phone || "No phone number"}
          </p>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="mt-3 px-3 py-1.5 bg-red-500 text-white rounded-md hover:bg-red-600 text-sm"
          >
            Logout
          </button>
        </div>

        {/* Right Side - Form */}
        <div className="md:col-span-2 bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Account Information</h3>
          <div className="space-y-4">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                First Name
              </label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                disabled={!editing}
                className="mt-1 block w-full border rounded-lg px-3 py-2 disabled:bg-gray-100"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Last Name
              </label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                disabled={!editing}
                className="mt-1 block w-full border rounded-lg px-3 py-2 disabled:bg-gray-100"
              />
            </div>

            {/* Email (always disabled) */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email
              </label>
              <input
                value={form.email}
                disabled
                className="mt-1 block w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Phone Number
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={!editing}
                className="mt-1 block w-full border rounded-lg px-3 py-2 disabled:bg-gray-100"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-6">
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Edit
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    // Reset back to current userData
                    setForm({
                      firstName: userData.firstName || "",
                      lastName: userData.lastName || "",
                      email: userData.email,
                      phone: userData.phone || "",
                    });
                    setEditing(false);
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 text-sm"
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
