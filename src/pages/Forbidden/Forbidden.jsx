import React from "react";

import { Lock } from "lucide-react";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-purple-900 to-indigo-950 p-4 font-sans text-white">
      <Lock className="text-6xl text-red-500 mb-6 animate-bounce" />{" "}
     
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-600 mb-4">
        403 - Forbidden
      </h1>
      <p className="text-lg md:text-xl text-gray-300 mt-2 max-w-md mx-auto leading-relaxed">
        Sorry, you do not have permission to access this page. Please contact an
        administrator if you believe this is a mistake.
      </p>
      <a
        href="/"
        className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold text-lg rounded-full shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-1 hover:scale-105 mt-10"
      >
        Go to Home
      </a>
    </div>
  );
};

export default Forbidden;
