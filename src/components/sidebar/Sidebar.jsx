import React from "react";
import {
  AccountCircleOutlined,
  ExitToAppOutlined,
  Inventory2Outlined,
  PersonOutlineOutlined,
  ViewStreamOutlined,
  Category,
  Image,
  Close as CloseIcon,
} from "@mui/icons-material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { Link, useLocation, useNavigate } from "react-router-dom";

// REMOVED: Delivery, Stats, Notifications
const navItems = [
  { label: "Dashboard", path: "/", Icon: DashboardIcon },
  { label: "Home Slide", path: "/slides", Icon: Image },
  { label: "Category", path: "/categories", Icon: Category },
  { label: "Products", path: "/products", Icon: Inventory2Outlined },
  { label: "Users", path: "/users", Icon: PersonOutlineOutlined },
  { label: "Orders", path: "/orders", Icon: ViewStreamOutlined },
];

const Sidebar = ({ open, setOpen }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <>
      {/* Dark overlay UNDER navbar, only on mobile */}
      <div
        className={`fixed inset-x-0 top-[56px] bottom-0 bg-black/40 z-30 lg:hidden transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar panel – starts BELOW navbar (56px) */}
      <aside
        className={`fixed left-0 top-[56px] z-30 w-[240px] h-[calc(100vh-56px)]
          border-r border-gray-200 bg-white transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
          overflow-y-auto`}
      >
        {/* Mobile-only header with Close */}
        <div className="lg:hidden flex justify-between items-center px-4 h-12 border-b">
          <span className="font-bold text-indigo-600">Menu</span>
          <button
            onClick={() => {
              setOpen(false);
              navigate("/"); // back to dashboard as you asked
            }}
            aria-label="Close menu"
          >
            <CloseIcon className="text-gray-700" />
          </button>
        </div>

        <nav className="px-2 py-3 space-y-1">
          {navItems.map(({ label, path, Icon }) => {
            const active = isActive(path);
            return (
              <Link
                to={path}
                key={path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-r-md transition-all text-base ${
                  active
                    ? "bg-indigo-50 text-indigo-700 font-semibold border-l-4 border-indigo-600"
                    : "text-gray-600 hover:bg-indigo-50"
                }`}
              >
                <Icon className={active ? "text-indigo-600" : "text-gray-500"} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* bottom actions */}
        <div className="mt-auto p-4">
          <button
            onClick={() => navigate("/profile")}
            className="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100"
          >
            <AccountCircleOutlined className="text-gray-600" />
            <span className="text-base text-gray-700">Profile</span>
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full mt-2 flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-base text-gray-700"
          >
            <ExitToAppOutlined className="text-gray-600" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
