import React, { useEffect, useState, useRef } from "react";
import { db } from "../../firebase";
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from "firebase/firestore";

// MUI Icons
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { toast, ToastContainer } from "react-toastify";

const truncate = (s, n = 15) => (s && s.length > n ? s.slice(0, n - 3) + "…" : s);

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 6;
  const [search, setSearch] = useState("");
  const [selectedAll, setSelectedAll] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const unsubRef = useRef(null);


  const handleDeleteSelected = () => {
  toast.info("Deleting users is not allowed in the admin panel.");
};



  useEffect(() => {
    const col = collection(db, "users");
    const q = query(col, orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

      // ✅ Only keep role === "user"
      const filteredArr = arr.filter((u) => u.role === "user");
      setUsers(filteredArr);
    });
    unsubRef.current = unsub;
    return () => unsub();
  }, []);

  useEffect(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      setFiltered(users);
      setPage(1);
      return;
    }
    const out = users.filter((u) => {
      const name = ((u.firstName || "") + " " + (u.lastName || "")).toLowerCase();
      const email = (u.email || "").toLowerCase();
      return name.includes(q) || email.includes(q);
    });
    setFiltered(out);
    setPage(1);
  }, [users, search]);

  useEffect(() => {
    if (!search) setFiltered(users);
  }, [users]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleSelectAll = () => {
    if (selectedAll) {
      setSelectedAll(false);
      setSelectedIds(new Set());
    } else {
      setSelectedAll(true);
      setSelectedIds(new Set(users.map((u) => u.id)));
    }
  };

  const toggleSingleSelect = (id) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const deleteUser = async (id) => {
    try {
      await deleteDoc(doc(db, "users", id));
      console.log("✅ Deleted user:", id);
    } catch (error) {
      console.error("❌ Error deleting user:", error);
    }
  };

  const deleteAll = async () => {
    try {
      const idsArray = Array.from(selectedIds);
      await Promise.all(idsArray.map((id) => deleteDoc(doc(db, "users", id))));
      console.log("✅ Deleted all selected users:", idsArray);
      setSelectedIds(new Set());
      setSelectedAll(false);
    } catch (error) {
      console.error("❌ Error deleting multiple users:", error);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Card Container */}
      <div className="bg-white shadow-md rounded-xl p-4">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold">Users List</h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
            {selectedIds.size > 0 && (
              /* <button
                onClick={deleteAll}
                className="px-3 py-2 bg-red-100 text-red-600 border border-red-300 rounded-lg hover:bg-red-200 transition w-full sm:w-auto"
              >
                Delete Selected
              </button> */
              <button onClick={handleDeleteSelected}
              className="px-3 py-2 bg-red-100 text-red-600 border border-red-300 rounded-lg hover:bg-red-200 transition w-full sm:w-auto"
              >Delete Selected</button>

            )}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="min-w-full border rounded-lg">
            <thead className="bg-gray-100">
              <tr className="text-left">
                <th className="p-3 w-10 text-center">
                  <input type="checkbox" checked={selectedAll} onChange={toggleSelectAll} />
                </th>
                <th className="p-3">USER</th>
                <th className="p-3 text-left">PHONE</th>
                <th className="p-3 text-left">CREATED</th>
                {/* Added role column */}
                <th className="p-3 text-left">ROLE</th>
                <th className="p-3 text-left">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((u) => (
                <tr key={u.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-3 text-center">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(u.id)}
                      onChange={() => toggleSingleSelect(u.id)}
                    />
                  </td>

                  {/* USER column */}
                  <td className="p-3 min-w-[150px]">
                    <div className="hidden sm:flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium flex-shrink-0">
                        {(u.firstName || "")[0] || "U"}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold truncate max-w-[220px]">
                          {(u.firstName || "") + " " + (u.lastName || "")}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-1 truncate max-w-[260px]">
                          <EmailIcon fontSize="small" className="text-gray-400 shrink-0" />
                          <span className="truncate">{u.email || "—"}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="p-3 text-gray-700 min-w-[100px]">
                    <div className="flex items-center gap-2">
                      <PhoneIcon fontSize="small" className="text-gray-500" />
                      {u.phone ? u.phone : <span className="italic text-gray-400">No phone</span>}
                    </div>
                  </td>

                  <td className="p-3 text-gray-700 min-w-[100px]">
                    <div className="flex items-center gap-2">
                      <CalendarTodayIcon fontSize="small" className="text-gray-500" />
                      <span>
                        {u.createdAt && u.createdAt.toDate
                          ? u.createdAt.toDate().toLocaleDateString()
                          : u.createdAt
                            ? new Date(u.createdAt).toLocaleDateString()
                            : "—"}
                      </span>
                    </div>
                  </td>

                  {/* ✅ Show role badge */}
                  <td className="p-3 text-gray-700">
                    <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-700 rounded">
                      Viewer
                    </span>
                  </td>

                  <td className="p-3 min-w-[80px]">
                    {/* <button
                      onClick={() => deleteUser(u.id)}
                      className="px-3 py-1 bg-red-100 text-red-600 border border-red-300 rounded-md hover:bg-red-200 transition"
                    >
                      Delete
                    </button> */}
                    <button
                    onClick={() => {
                      toast.info("User accounts cannot be deleted from admin panel.");
                    }}
                    className="px-3 py-1 bg-red-100 text-red-600 border border-red-300 rounded-md hover:bg-red-200 transition"
                  >
                    Delete
                  </button>
                  </td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         <div className="sm:hidden space-y-3">
      {pageData.map((u) => (
        <div key={u.id} className="p-4 border rounded-lg shadow-sm bg-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
              {(u.firstName || "")[0] || "U"}
            </div>
            <div className="min-w-0">
              <div className="font-semibold truncate">
                {(u.firstName || "") + " " + (u.lastName || "")}
              </div>
              <div className="text-sm text-gray-500 truncate">
                {u.email || "—"}
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-700 flex items-center gap-2">
            <PhoneIcon fontSize="small" className="text-gray-500" />
            {u.phone ? u.phone : <span className="italic text-gray-400">No phone</span>}
          </div>

          <div className="text-sm text-gray-700 flex items-center gap-2">
            <CalendarTodayIcon fontSize="small" className="text-gray-500" />
            {u.createdAt && u.createdAt.toDate
              ? u.createdAt.toDate().toLocaleDateString()
              : u.createdAt
              ? new Date(u.createdAt).toLocaleDateString()
              : "—"}
          </div>

          <div className="mt-2 flex justify-between items-center">
            <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-700 rounded">
              Viewer
            </span>
            <button
              onClick={() => {
                toast.info("User accounts cannot be deleted from admin panel.");
              }}
              className="px-3 py-1 bg-red-100 text-red-600 border border-red-300 rounded-md hover:bg-red-200 transition"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-2">
          <div className="text-sm text-gray-600">
            Showing {pageData.length} of {filtered.length} users
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1 rounded bg-blue-500 text-white disabled:opacity-50 disabled:bg-gray-300"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded border ${page === i + 1 ? "bg-blue-500 text-white" : "bg-white hover:bg-gray-100"
                  }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1 rounded bg-blue-500 text-white disabled:opacity-50 disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
