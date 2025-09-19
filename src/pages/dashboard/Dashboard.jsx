import { useEffect, useState } from "react";
import { auth, db } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { collection, getCountFromServer, query, where, getDocs } from "firebase/firestore"; // ✅ added query, where, getDocs
import Products from "../products/Products";
import { toast, ToastContainer } from "react-toastify";
import { useUserRole } from "../../hooks/useUserRole";

const Dashboard = () => {
  const [adminName, setAdminName] = useState("");
  const [counts, setCounts] = useState({ users: 0, orders: 0, products: 0, categories: 0 });
  const navigate = useNavigate();

  const { role} = useUserRole();


  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAdminName(user.displayName || user.email?.split("@")[0] || "Admin");
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // ✅ normal counts
        const [ordersSnap, productsSnap, categoriesSnap] = await Promise.all([
          getCountFromServer(collection(db, "orders")),
          getCountFromServer(collection(db, "medicine")),
          getCountFromServer(collection(db, "categories")),
        ]);

        // ✅ filter users with role === "user"
        const usersQuery = query(collection(db, "users"), where("role", "==", "user"));
        const usersSnap = await getDocs(usersQuery);

        console.log("Firestore counts:", {
          users: usersSnap.size, // ✅ only "user" role
          orders: ordersSnap.data().count,
          products: productsSnap.data().count,
          categories: categoriesSnap.data().count,
        });

        setCounts({
          users: usersSnap.size, // ✅ only "user" role counted
          orders: ordersSnap.data().count,
          products: productsSnap.data().count,
          categories: categoriesSnap.data().count,
        });
      } catch (e) {
        console.error("Error fetching counts:", e);
      }
    };
    fetchCounts();
  }, []);

  return (
    <div className="p-4">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-sky-300 to-indigo-600 rounded-xl p-6 text-white grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div>
          <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
            Welcome,
            <span className="block text-white/90">
              <span className="text-sky-100">{adminName}</span>
            </span>
          </div>
          <p className="opacity-90 mt-2 text-sm sm:text-base">
            Here’s what’s happening on your store today.
          </p>
          <button
            className="mt-4 px-4 py-2 w-full sm:w-auto bg-white text-indigo-600 rounded-md font-semibold hover:bg-slate-100"
            onClick={() => {
                          if (role !== "super-admin") {
                            toast.warn("🚫 Only admin can add products");
                            return;
                          }
                          navigate("/products/new");
                        }}
          >
            + Add Product
          </button>
        </div>

        <div className="hidden lg:flex w-full h-40 lg:h-48 items-center justify-end pr-2">
          <div className="w-40 h-32 bg-white/20 rounded-xl" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <StatCard label="Total Users" value={counts.users} icon="users" color="bg-emerald-600"/>
        <StatCard label="Total Orders" value={counts.orders} icon="orders" color="bg-indigo-600"/>
        <StatCard label="Total Products" value={counts.products} icon="products" color="bg-indigo-700"/>
        <StatCard label="Total Category" value={counts.categories} icon="category" color="bg-rose-600"/>
      </div>

      {/* Products Section */}
      <div className="mt-6">
        <Products/>
      </div>
    </div>
  );
};

const icons = {
  users: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.127a3 3 0 10-6 0M18 8a3 3 0 11-6 0 3 3 0 016 0zM6 8a3 3 0 106 0 3 3 0 00-6 0z" />
    </svg>
  ),
  orders: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h18M3 9h18M3 15h18M3 21h18" />
    </svg>
  ),
  products: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A4.255 4.255 0 0016.745 9H7.255A4.255 4.255 0 003 13.255V21h18v-7.745z" />
    </svg>
  ),
  category: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h6v6H3V5zm12 0h6v6h-6V5zM3 13h6v6H3v-6zm12 0h6v6h-6v-6z" />
    </svg>
  ),
};

const StatCard = ({ label, value, icon, color }) => {
  return (
    <div className={`${color} text-white rounded-xl p-3 sm:p-4 flex items-center justify-between`}>
      <div>
        <div className="text-white/90 text-xs sm:text-sm">{label}</div>
        <div className="text-lg sm:text-2xl font-bold">{value}</div>
      </div>
      <div className="opacity-90">{icons[icon]}</div>
    </div>
  );
};

export default Dashboard;
