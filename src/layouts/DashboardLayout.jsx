import React, { useState, useEffect } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { FaUser, FaPlus, FaList } from "react-icons/fa";
import { MdOutlineFactCheck, MdOutlineReport } from "react-icons/md";
import { Menu, X } from "lucide-react";
import Navbar from "../pages/shared/Navbar/Navbar";
import Footer from "../pages/shared/Footer/Footer";

// Mock role hook
const useUserRole = () => {
  const [role, setRole] = useState("user");
  const [roleLoading, setRoleLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRole("user"); // default: user
      setRoleLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return { role, roleLoading, setRole };
};

const DashboardLayout = () => {
  const { role, roleLoading, setRole } = useUserRole();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-purple-700 hover:text-white transition-colors duration-200 ${
      isActive ? "bg-purple-700 text-white shadow-md" : ""
    }`;

  const commonNavLinks = (
    <>
      <li>
        <NavLink to="/dashboard/profile" className={navItemClass}>
          <FaUser /> My Profile
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/add-product" className={navItemClass}>
          <FaPlus /> Add Product
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/my-products" className={navItemClass}>
          <FaList /> My Products
        </NavLink>
      </li>
    </>
  );

  const moderatorNavLinks = (
    <>
      <li>
        <NavLink to="/dashboard/review-queue" className={navItemClass}>
          <MdOutlineFactCheck /> Review Queue
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/reported" className={navItemClass}>
          <MdOutlineReport /> Reported Content
        </NavLink>
      </li>
    </>
  );

  const adminNavLinks = (
    <>
      <li>
        <NavLink to="/dashboard/stats" className={navItemClass}>
          📊 Statistics
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/users" className={navItemClass}>
          👥 Manage Users
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/coupons" className={navItemClass}>
          🏷️ Manage Coupons
        </NavLink>
      </li>
    </>
  );

  return (
    <div>

   < Navbar></Navbar>
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Mobile Topbar */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-gray-900 shadow-md">
        <button onClick={() => setIsDrawerOpen(true)}>
          <Menu className="h-7 w-7 text-white" />
        </button>
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Dashboard
        </h1>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="bg-gray-700 text-white rounded px-2 py-1 text-sm"
        >
          <option value="user">User</option>
          <option value="moderator">Moderator</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Drawer Sidebar */}
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static z-40 top-0 left-0 h-screen w-64 bg-gray-900 shadow-lg transform ${
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out lg:translate-x-0`}
        >
          {/* Close button (Mobile only) */}
          <div className="lg:hidden flex justify-between items-center p-4 border-b border-gray-700">
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              AppOrbit
            </h2>
            <button onClick={() => setIsDrawerOpen(false)}>
              <X className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* Sidebar content */}
          <div className="p-6 h-[calc(100vh-64px)] overflow-y-auto">
            <ul className="space-y-2">
              {commonNavLinks}
              {!roleLoading && role === "moderator" && moderatorNavLinks}
              {!roleLoading && role === "admin" && (
                <>
                  {moderatorNavLinks}
                  {adminNavLinks}
                </>
              )}
            </ul>
            <div className="mt-8 pt-4 border-t border-gray-700"></div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto  bg-gray-50 dark:bg-gray-950">
          <Outlet />
        </main>
      </div>
    </div>
     <Footer></Footer>
     </div>
  );
};

export default DashboardLayout;
