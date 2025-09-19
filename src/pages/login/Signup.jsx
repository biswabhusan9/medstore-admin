import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Signup() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      // create users/{uid} with role "viewer"
      await setDoc(doc(db, "users", cred.user.uid), {
        email: form.email,
        firstName: form.firstName || "",
        lastName: form.lastName || "",
        phone: form.phone || "",
        role: "viewer",          // <-- important
        createdAt: serverTimestamp()
      });
      toast.success("Account created — you can now visit the admin UI (read-only).");
      navigate("/login", { replace: true });
// navigate("/", { replace: true });//navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-[420px] bg-white border rounded-lg p-6 flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Visitor Signup (read-only)</h2>

        <input name="firstName" value={form.firstName} onChange={handleChange}
          placeholder="First name" className="border px-3 py-2 rounded" />

        <input name="lastName" value={form.lastName} onChange={handleChange}
          placeholder="Last name" className="border px-3 py-2 rounded" />

        <input name="phone" value={form.phone} onChange={handleChange}
          placeholder="Phone (optional)" className="border px-3 py-2 rounded" />

        <input required name="email" value={form.email} onChange={handleChange}
          placeholder="Email" type="email" className="border px-3 py-2 rounded" />

        <input required name="password" value={form.password} onChange={handleChange}
          placeholder="Password" type="password" className="border px-3 py-2 rounded" />

        <div className="flex items-center justify-between gap-2">
          <button disabled={loading} type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            {loading ? "Signing up..." : "Sign up"}
          </button>
          <Link to="/login" className="text-sm text-blue-600">Already have an account?</Link>
        </div>
      </form>
    </div>
  );
}
