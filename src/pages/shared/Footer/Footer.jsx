import React from 'react';
// import { Link } from 'react-router-dom'; // Replaced with <a> tags for broader compatibility
import '@fortawesome/fontawesome-free/css/all.min.css'; // Ensure FontAwesome is loaded

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">

        {/* Branding & Description */}
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            AppOrbit
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Discover and share cutting-edge tech products, apps, tools, and ideas. Join our community of innovators.
          </p>
          <p className="text-xs text-gray-500 mt-4">
            &copy; {new Date().getFullYear()} AppOrbit — All rights reserved.
          </p>
        </div>

        {/* Navigation Links - Explore */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-purple-400 transition-colors duration-200">Home</a></li>
            <li><a href="/products" className="hover:text-purple-400 transition-colors duration-200">Products</a></li>
            <li><a href="/dashboard" className="hover:text-purple-400 transition-colors duration-200">Dashboard</a></li>
            <li><a href="/submit" className="hover:text-purple-400 transition-colors duration-200">Submit Product</a></li>
          </ul>
        </div>

        {/* Navigation Links - Support */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/faq" className="hover:text-purple-400 transition-colors duration-200">FAQ</a></li>
            <li><a href="/contact" className="hover:text-purple-400 transition-colors duration-200">Contact Us</a></li>
            <li><a href="/privacy" className="hover:text-purple-400 transition-colors duration-200">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-purple-400 transition-colors duration-200">Terms of Service</a></li>
          </ul>
        </div>

        {/* Social Icons & Newsletter (Optional addition for more engagement) */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Connect</h3>
          <div className="flex space-x-5 mt-2 mb-6">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors duration-200" aria-label="Twitter">
              <i className="fab fa-twitter fa-2x"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-red-600 transition-colors duration-200" aria-label="YouTube">
              <i className="fab fa-youtube fa-2x"></i>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-700 transition-colors duration-200" aria-label="Facebook">
              <i className="fab fa-facebook fa-2x"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-sky-600 transition-colors duration-200" aria-label="LinkedIn">
              <i className="fab fa-linkedin fa-2x"></i>
            </a>
          </div>

          {/* Optional: Newsletter Signup */}
          <h3 className="text-xl font-bold mb-3 text-white">Stay Updated</h3>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 flex-grow"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-semibold rounded-lg shadow-md hover:from-purple-700 hover:to-indigo-800 transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
