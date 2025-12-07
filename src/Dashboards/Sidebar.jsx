
import React from "react";
import { NavLink } from "react-router-dom";
import { FiUser, FiBox, FiShoppingCart, FiStar, FiSettings } from "react-icons/fi";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: <FiUser /> },
  { to: "/dashboard/users", label: "Users", icon: <FiUser /> },
  { to: "/dashboard/products", label: "Products", icon: <FiBox /> },
  { to: "/dashboard/orders", label: "Orders", icon: <FiShoppingCart /> },
  { to: "/dashboard/reviews", label: "Reviews", icon: <FiStar /> },
  { to: "/dashboard/settings", label: "Settings", icon: <FiSettings /> },
  { to: "/dashboard/products/add", label: "Add Product", icon: <FiBox /> },
];

const Sidebar = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-6 text-yellow-400">Admin Panel</h2>
      <nav className="flex flex-col gap-2">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive ? "bg-yellow-500/10 text-yellow-400" : "text-gray-300 hover:bg-white/5"
              }`
            }
          >
            <span className="text-lg">{l.icon}</span>
            <span className="text-sm font-medium">{l.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;