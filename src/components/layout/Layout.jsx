import React, { useEffect, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Lock page scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar (always rendered; handles its own responsive behavior) */}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Content column; shift right on desktop to make room for sidebar */}
      <div className="flex-1 min-h-screen flex flex-col lg:ml-[240px]">
        <Navbar setSidebarOpen={setSidebarOpen} />
        {/* push content below fixed navbar */}
        <main className="pt-[56px] p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
