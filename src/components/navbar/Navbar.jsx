// import React, { useEffect, useState, useRef } from "react"; // ⭐ ADDED useRef
// import { NotificationsNoneOutlined, Menu as MenuIcon } from "@mui/icons-material";
// import { useNavigate } from "react-router-dom";
// import { auth } from "../../firebase";
// import { signOut } from "firebase/auth";
// import { useCurrentUser } from "../../hooks/useCurrentUser";

// const Navbar = ({ setSidebarOpen }) => {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();
//   const user = useCurrentUser();

//   const dropdownRef = useRef(null); // ⭐ ADDED

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 8);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

  
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };
//     if (open) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [open]);

//   const handleLogout = async () => {
//     await signOut(auth);
//     navigate("/login");
//   };

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-40 transition-shadow duration-150 ${
//         scrolled ? "shadow-md" : "shadow-none"
//       } bg-white/95 backdrop-blur-sm border-b border-gray-100`}
//     >
//       <div className="h-[56px] px-4 md:px-6 flex items-center justify-between">
//         {/* Left: menu + brand */}
//         <div className="flex items-center gap-3">
//           <button
//             className="lg:hidden p-1 rounded hover:bg-gray-100"
//             onClick={() => setSidebarOpen(true)}
//             aria-label="Open menu"
//           >
//             <MenuIcon />
//           </button>
//           <button onClick={() => navigate("/")} className="flex items-center gap-2">
//             <span className="text-indigo-600 font-bold text-lg">Medicine Admin</span>
//           </button>
//         </div>

//         {/* Right: notifications + profile */}
//         <div className="flex items-center gap-4 relative">
//           <div className="relative">
//             <NotificationsNoneOutlined className="text-gray-600" />
//             <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-xs font-bold flex items-center justify-center">
//               0
//             </div>
//           </div>

//           {/* Profile Dropdown */}
//           <div className="relative" ref={dropdownRef}> {/* ⭐ ADDED ref here */}
//             <img
//               src="/profile-placeholder.svg"
//               alt="Profile"
//               className="w-8 h-8 rounded-full object-cover border cursor-pointer"
//               onClick={() => setOpen((prev) => !prev)}
//             />
//             {open && (
//               <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border p-3 z-50">
//                 {/* Profile Info */}
//                 <div className="flex items-center gap-3 border-b pb-3 mb-3">
//                   <img
//                     src="/profile-placeholder.svg"
//                     alt="Avatar"
//                     className="w-10 h-10 rounded-full border"
//                   />
//                   <div className="min-w-0">
//                     <p className="font-medium text-gray-800 truncate max-w-[140px]">
//                       {user?.firstName || ""} {user?.lastName || ""}
//                     </p>
//                     <p className="text-sm text-gray-500 truncate max-w-[140px]">
//                       {user?.email}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <button
//                   onClick={() => {
//                     setOpen(false);
//                     navigate("/profile");
//                   }}
//                   className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100"
//                 >
//                   Profile
//                 </button>
//                 <button
//                   onClick={handleLogout}
//                   className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-red-600"
//                 >
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

import React, { useEffect, useState, useRef } from "react";
import { NotificationsNoneOutlined, Menu as MenuIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useCurrentUser } from "../../hooks/useCurrentUser";

const Navbar = ({ setSidebarOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const user = useCurrentUser();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    /* Header stays full width so background/border span entire viewport */
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-shadow duration-150
        ${scrolled ? "shadow-md" : "shadow-none"}
        bg-white/95 backdrop-blur-sm border-b border-gray-100`}
    >
      {/* Inner container is offset on large screens to make room for sidebar */}
      <div className="h-[56px] px-4 md:px-6 flex items-center justify-between lg:ml-[240px]">
        {/* Left: mobile menu + brand */}
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden p-1 rounded hover:bg-gray-100"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>

          <button onClick={() => navigate("/")} className="flex items-center gap-2">
            <span className="text-indigo-600 font-bold text-lg">Medicine Admin</span>
          </button>
        </div>

        {/* Right: notifications + profile */}
        <div className="flex items-center gap-4 relative">
          <div className="relative">
            <NotificationsNoneOutlined className="text-gray-600" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-xs font-bold flex items-center justify-center">
              0
            </div>
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <img
              src="/profile-placeholder.svg"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border cursor-pointer"
              onClick={() => setOpen((prev) => !prev)}
            />
            {open && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border p-3 z-50">
                <div className="flex items-center gap-3 border-b pb-3 mb-3">
                  <img
                    src="/profile-placeholder.svg"
                    alt="Avatar"
                    className="w-10 h-10 rounded-full border"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-gray-800 truncate max-w-[140px]">
                      {user?.firstName || ""} {user?.lastName || ""}
                    </p>
                    <p className="text-sm text-gray-500 truncate max-w-[140px]">
                      {user?.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setOpen(false);
                    navigate("/profile");
                  }}
                  className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100"
                >
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-red-600"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
