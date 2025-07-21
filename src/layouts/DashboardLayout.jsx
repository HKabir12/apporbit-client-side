import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { FaUser, FaPlus, FaList } from "react-icons/fa";
import { MdOutlineFactCheck, MdOutlineReport } from "react-icons/md";
import { BarChart, Menu, Tag, Users, X } from "lucide-react";
import Navbar from "../pages/shared/Navbar/Navbar";
import Footer from "../pages/shared/Footer/Footer";
import useUserRole from "../hooks/useUserRole";

const DashboardLayout = () => {
  const { role, roleLoading } = useUserRole();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-purple-700 hover:text-white transition duration-200 ${
      isActive ? "bg-purple-700 text-white shadow-md" : ""
    }`;

  // User role-based links
  const userNavLinks = (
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
          <BarChart size={20} /> Statistics
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/users" className={navItemClass}>
          <Users size={20} /> Manage Users
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/coupons" className={navItemClass}>
          <Tag size={20} /> Manage Coupons
        </NavLink>
      </li>
    </>
  );

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-950 text-white">
        {/* Mobile Header */}
        <div className="lg:hidden flex justify-between items-center px-4 py-3 bg-gray-900 shadow">
          <button onClick={() => setIsDrawerOpen(true)}>
            <Menu className="h-6 w-6 text-white" />
          </button>
          <h1 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Dashboard
          </h1>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside
            className={`fixed lg:static top-0 left-0 z-50 h-screen w-64 bg-gray-900 shadow-md transform ${
              isDrawerOpen ? "translate-x-0" : "-translate-x-full"
            } transition-transform duration-300 ease-in-out lg:translate-x-0`}
          >
            {/* Mobile Close Button */}
            <div className="lg:hidden flex justify-between items-center p-4 border-b border-gray-700">
              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                AppOrbit
              </h2>
              <button onClick={() => setIsDrawerOpen(false)}>
                <X className="h-6 w-6 text-white" />
              </button>
            </div>

            {/* Sidebar Links */}
            <div className="p-6 overflow-y-auto h-[calc(100vh-64px)]">
              <ul className="space-y-2">
                {!roleLoading && role === "user" && userNavLinks}
                {!roleLoading && role === "moderator" && moderatorNavLinks}
                {!roleLoading && role === "admin" && adminNavLinks}
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-950">
            <Outlet />
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardLayout;
