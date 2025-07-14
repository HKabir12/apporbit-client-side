import React from 'react';
import { Link } from 'react-router';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Branding & Description */}
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-primary">AppOrbit</h2>
          <p className="text-sm text-gray-500">
            Discover and share cutting-edge tech products, apps, tools, and ideas.
          </p>
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} AppOrbit — All rights reserved.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="footer-title">Explore</h3>
            <ul className="space-y-1 text-sm">
              <li><Link to="/" className="link link-hover">Home</Link></li>
              <li><Link to="/products" className="link link-hover">Products</Link></li>
              <li><Link to="/dashboard" className="link link-hover">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Support</h3>
            <ul className="space-y-1 text-sm">
              <li><Link to="/faq" className="link link-hover">FAQ</Link></li>
              <li><Link to="/contact" className="link link-hover">Contact</Link></li>
              <li><Link to="/privacy" className="link link-hover">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="footer-title">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-blue-400" aria-label="Twitter">
              <i className="fa-brands fa-twitter fa-lg"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-red-600" aria-label="YouTube">
              <i className="fa-brands fa-youtube fa-lg"></i>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-700" aria-label="Facebook">
              <i className="fa-brands fa-facebook fa-lg"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-sky-600" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin fa-lg"></i>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
