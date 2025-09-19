import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import { Link } from "react-router-dom"

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form className="w-full max-w-[380px] bg-white border border-slate-200 rounded-lg p-6 flex flex-col gap-3" onSubmit={handleSubmit}>
        <h2 className="text-xl font-semibold">Admin Login</h2>
        <input
          className="border border-slate-300 rounded-md px-3 py-2"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="border border-slate-300 rounded-md px-3 py-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 disabled:opacity-70" disabled={loading} type="submit">
          {loading ? "Signing in..." : "Login"}
        </button>
        <div className="text-sm mt-2 flex justify-between items-center">
          <span className="text-gray-600">Don't have an account?</span>
          <Link to="/signup" className="text-blue-600">Visitor signup</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;