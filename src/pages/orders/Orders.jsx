import React, { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../../firebase";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Phone,
  MapPin,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import OrderDetails from "./OrderDetails";
import { toast } from "react-toastify";
import {useUserRole} from "../../hooks/useUserRole";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 7;

  const { role } = useUserRole();

  useEffect(() => {
    const fetchOrders = async () => {
      // ✅ sort by newest first
      const q = query(collection(db, "orders"), orderBy("date", "desc"));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setOrders(sortOrders(list)); // ✅ sort after fetching
    };
    fetchOrders();
  }, []);

  // ✅ Function to sort orders with Delivered & Cancelled at bottom
  const sortOrders = (list) => {
    return [...list].sort((a, b) => {
      const isADone = a.status === "Delivered" || a.status === "Cancelled";
      const isBDone = b.status === "Delivered" || b.status === "Cancelled";

      if (isADone && !isBDone) return 1;  // a goes down
      if (!isADone && isBDone) return -1; // b goes down
      // keep normal date sorting (newest first)
      return b.date?.toMillis() - a.date?.toMillis();
    });
  };


  const handleDelete = (e) => {
    e.stopPropagation();
    toast.info("Deleting orders is not allowed.");
  };

  const handleStatusChange = async (e, orderId) => {
    e.stopPropagation();
    if (role !== "admin" && role !== "super-admin") {
      toast.warning("You don’t have permission to update order status.");
      return;
    }
 try {
    const newStatus = e.target.value;
    const orderRef = doc(db, "orders", orderId);
    await updateDoc(orderRef, { status: newStatus });

    setOrders((prev) =>
      sortOrders(
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      )
    );

    // ✅ Success toast when admin changes status
    toast.success(`Order status updated to "${newStatus}" ✅`);
  } catch (err) {
    console.error(err);
    toast.error("Failed to update order status ❌");
  }
};

   

  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = timestamp.toDate();
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const toggleExpand = (id) => {
    setExpandedOrderId((prev) => (prev === id ? null : id));
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Confirmed":
        return "bg-blue-100 text-blue-800";
      case "On The Way":
        return "bg-purple-100 text-purple-800";
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.address?.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      order.address?.phone?.includes(search) ||
      order.address?.address?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const startIndex = (currentPage - 1) * ordersPerPage;
  const currentOrders = filteredOrders.slice(
    startIndex,
    startIndex + ordersPerPage
  );

  return (
    <div className="p-6">
      {/* Title + Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-3">
        <h2 className="text-xl font-semibold">Orders</h2>
        <input
          type="text"
          placeholder="Search orders..."
          className="border rounded-xl px-4 py-2 w-full md:w-64"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Orders Table (Desktop) */}
      <div className="hidden md:block bg-white rounded-2xl shadow-md overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Address</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              return (
                <React.Fragment key={order.id}>
                  <tr
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => toggleExpand(order.id)}
                  >
                    <td className="px-4 py-3">
                      {isExpanded ? <ChevronUp /> : <ChevronDown />}
                    </td>
                    <td className="px-4 py-3">{order.address?.fullName}</td>
                    <td className="px-4 py-3 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      {order.address?.phone}
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate">
                      <MapPin className="inline w-4 h-4 mr-1 text-gray-500" />
                      {order.address?.address}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      ₹{order.grandTotal}
                    </td>
                    <td className="px-4 py-3">{formatDate(order.date)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(e, order.id)}
                        onClick={(e) => e.stopPropagation()}
                        className={`px-3 py-1 font-semibold text-sm cursor-pointer appearance-none ${getStatusClasses(
                          order.status
                        )} border-none focus:outline-none focus:ring-0`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="On The Way">On The Way</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={(e) => handleDelete(e, order.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>

                  {/* Expand Row */}
                  <AnimatePresence>
                    {isExpanded && (
                      <tr>
                        <td colSpan="8" className="bg-gray-50">
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="p-4"
                          >
                            <OrderDetails order={order} />
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Orders Card View (Mobile) */}
      <div className="grid gap-4 md:hidden">
        {currentOrders.map((order) => {
          const isExpanded = expandedOrderId === order.id;
          return (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md p-4 space-y-2"
              onClick={() => toggleExpand(order.id)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{order.address?.fullName}</h3>
                {isExpanded ? <ChevronUp /> : <ChevronDown />}
              </div>
              <p className="text-sm flex items-center gap-1">
                <Phone className="w-4 h-4 text-gray-500" />{" "}
                {order.address?.phone}
              </p>
              <p className="text-sm flex items-start gap-1">
                <MapPin className="w-4 h-4 text-gray-500 mt-1" />{" "}
                {order.address?.address}
              </p>
              <p className="font-medium">₹{order.grandTotal}</p>
              <p className="text-sm text-gray-600">{formatDate(order.date)}</p>
              <div>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(e, order.id)}
                  onClick={(e) => e.stopPropagation()}
                  className={`px-3 py-1 font-semibold text-sm cursor-pointer rounded-lg ${getStatusClasses(
                    order.status
                  )}`}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="On The Way">On The Way</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={(e) => handleDelete(e, order.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Expand details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-2"
                  >
                    <OrderDetails order={order} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className={`px-4 py-2 rounded-lg border ${
              currentPage === 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            Prev
          </button>
          <span className="text-gray-600">
            Page <span className="font-semibold">{currentPage}</span> of{" "}
            <span className="font-semibold">{totalPages}</span>
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className={`px-4 py-2 rounded-lg border ${
              currentPage === totalPages
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
