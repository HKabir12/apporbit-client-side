// src/components/ExtraSections/CommunityStats.jsx
import React, { useEffect, useState } from "react";

const CommunityStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("/communityStats.json") // Place this file in `public/`
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  if (!stats) return null;

  return (
    <section className="bg-gradient-to-br from-purple-800 to-indigo-900 rounded-2xl shadow-2xl p-6 md:p-10 text-white text-center  mx-4 md:mx-10 my-10">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-6 md:mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-300">
        Join Our Thriving Community
      </h2>

      <p className="text-base md:text-lg text-gray-200 mb-8 md:mb-10 max-w-3xl mx-auto">
        Connect with innovators, entrepreneurs, and tech enthusiasts.
      </p>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 md:gap-8 mb-10 md:mb-12">
        <div className="p-5 md:p-6 bg-purple-700 bg-opacity-40 rounded-xl border border-purple-600 min-w-[200px]">
          <span className="text-4xl md:text-5xl font-bold text-yellow-300">
            {stats.members}+
          </span>
          <p className="text-base md:text-lg mt-2">Active Members</p>
        </div>

        <div className="p-5 md:p-6 bg-indigo-700 bg-opacity-40 rounded-xl border border-indigo-600 min-w-[200px]">
          <span className="text-4xl md:text-5xl font-bold text-green-300">
            {stats.discussions}+
          </span>
          <p className="text-base md:text-lg mt-2">Daily Discussions</p>
        </div>

        <div className="p-5 md:p-6 bg-pink-700 bg-opacity-40 rounded-xl border border-pink-600 min-w-[200px]">
          <span className="text-4xl md:text-5xl font-bold text-blue-300">
            {stats.newProducts}+
          </span>
          <p className="text-base md:text-lg mt-2">New Products Monthly</p>
        </div>
      </div>

      <button className="px-6 md:px-8 py-3 md:py-4 bg-white text-gray-900 font-semibold md:font-bold text-base md:text-xl rounded-full shadow-lg hover:bg-gray-200 transition duration-300">
        Start Contributing Today!
      </button>
    </section>
  );
};

export default CommunityStats;
