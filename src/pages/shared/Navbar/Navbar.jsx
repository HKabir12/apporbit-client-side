import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router"; // ✅ Fixed import
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logOut()
      .then(() => {
        console.log("✅ Logged out");
        setDropdownOpen(false);
        navigate("/");
      })
      .catch((err) => console.error("❌ Logout failed:", err));
  };

  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "btn btn-sm btn-primary" : "btn btn-sm btn-ghost"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/products"
        className={({ isActive }) =>
          isActive ? "btn btn-sm btn-primary" : "btn btn-sm btn-ghost"
        }
      >
        Products
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 lg:px-8">
      {/* Left: Logo */}
      <div className="navbar-start">
        <Link to="/" className="text-2xl font-bold text-primary">
          AppOrbit
        </Link>
      </div>

      {/* Center: Desktop Nav */}
      <div className="navbar-center hidden lg:flex">
        <div className="flex space-x-2">{navLinks}</div>
      </div>

      {/* Right: Auth / Profile */}
      <div className="navbar-end">
        {!user ? (
          <div className="hidden md:flex items-center gap-2">
            <Link to="/login" className="btn btn-sm btn-outline">
              Login
            </Link>
            <Link to="/register" className="btn btn-sm btn-primary">
              Register
            </Link>
          </div>
        ) : (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  src={user.photoURL || "https://i.pravatar.cc/150?img=3"}
                  alt="User Avatar"
                />
              </div>
            </button>

            {dropdownOpen && (
              <ul
                className="absolute right-0 mt-3 z-50 p-2 w-48 menu bg-base-100 shadow-lg rounded-box space-y-1"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <li>
                  <span className="font-semibold cursor-default">
                    {user.displayName || "User"}
                  </span>
                </li>
                <li>
                  <Link to="/dashboard" onClick={() => setDropdownOpen(false)}>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:text-white"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            )}
          </div>
        )}

        {/* Mobile menu (hamburger) */}
        <div className="lg:hidden ml-2 dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[99] p-2 shadow bg-base-100 rounded-box w-40"
          >
            {navLinks}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
