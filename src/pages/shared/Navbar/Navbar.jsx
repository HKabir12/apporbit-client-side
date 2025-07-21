import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router"; // ✅ Fixed import
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleLogout = () => {
    logOut()
      .then(() => {
        console.log("✅ Logged out");
        setDropdownOpen(false);
        navigate("/");
      })
      .catch((err) => console.error("❌ Logout failed:", err));
  };
  const isActiveLink = (path) => {
    // In a real app with react-router-dom, you'd use `useMatch` or `useLocation`
    return window.location.pathname === path;
  };
  const navLinks = (
    <>
      <li>
        <a
          href="/"
          className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
            isActiveLink("/")
              ? "bg-purple-600 text-white shadow-md"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(false)} // Close mobile menu on click
        >
          Home
        </a>
      </li>
      <li>
        <a
          href="/products"
          className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
            isActiveLink("/products")
              ? "bg-purple-600 text-white shadow-md"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(false)} // Close mobile menu on click
        >
          Products
        </a>
      </li>
      
    </>
  );
  return (
    <div className="bg-gray-900 shadow-xl px-4 lg:px-8 py-3 relative z-50 font-sans">
      <div className="container mx-auto flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <a
            href="/"
            className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600"
          >
            AppOrbit
          </a>
        </div>

        {/* Center: Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-2">
          <ul className="flex space-x-2">{navLinks}</ul>
        </div>

        {/* Right: Auth / Profile and Mobile Menu Toggle */}
        <div className="flex items-center space-x-4">
          {!user ? (
            <div className="hidden md:flex items-center gap-3">
              <a
                href="/login"
                className="px-5 py-2 border border-purple-600 text-purple-400 rounded-full hover:bg-purple-600 hover:text-white transition duration-300"
              >
                Login
              </a>
              <a
                href="/register"
                className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-full shadow-md hover:from-purple-700 hover:to-indigo-800 transition duration-300"
              >
                Register
              </a>
              {/* Mock Login Button for demonstration */}
              {/* <button
                onClick={handleMockLogin}
                className="px-5 py-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition duration-300"
              >
                Mock Login
              </button> */}
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-200"
                aria-label="User menu"
              >
                <img
                  src={user.photoURL || "https://i.pravatar.cc/150?img=3"}
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />
              </button>

              {dropdownOpen && (
                <ul
                  className="absolute right-0 mt-3 p-3 w-52 bg-gray-800 rounded-xl shadow-xl space-y-2 text-gray-200 animate-fade-in-down"
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <li>
                    <span className="block px-3 py-2 text-lg font-semibold text-white truncate cursor-default">
                      {user.displayName || "User"}
                    </span>
                  </li>
                  <li>
                    <a
                      href="/dashboard"
                      className="block px-3 py-2 hover:bg-gray-700 rounded-lg transition-colors duration-200"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Dashboard
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-red-400 hover:bg-red-700 hover:text-white rounded-lg transition-colors duration-200"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              )}
            </div>
          )}

          {/* Mobile menu (hamburger) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-md transition-all duration-300"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                // Close icon (X)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 transform rotate-90 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 transition-transform duration-300"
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
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Content */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-gray-900 shadow-lg transition-all duration-300 ease-in-out transform ${
          isMobileMenuOpen
            ? "translate-y-0 opacity-100 visible"
            : "-translate-y-full opacity-0 invisible"
        }`}
      >
        <ul className="flex flex-col p-4 space-y-2">
          {navLinks}
          {!user && (
            <>
              <li>
                <a
                  href="/login"
                  className="block px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </a>
              </li>
              <li>
                <a
                  href="/register"
                  className="block px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register
                </a>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
