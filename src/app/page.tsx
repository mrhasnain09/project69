"use client";

import React from "react";

const HouseMaps = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-300 flex flex-col justify-center items-center text-center px-6 py-12 space-y-8">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-gray-800 drop-shadow-lg">
        Modern House Maps
      </h1>

      {/* Description */}
      <p className="text-lg text-gray-700 max-w-xl">
        Explore creative and modern house maps for your dream home. 
        Perfectly designed to match comfort, beauty, and practicality.
      </p>

      {/* House Map Image */}
      <div className="mt-6">
        <img
          src="home.jpeg"
          alt="House Map"
          className="w-96 h-64 object-cover rounded-xl shadow-lg border-4 border-white"
        />
      </div>

      {/* Button */}
      <div className="mt-8">
        <button className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-blue-700 transition">
          View More
        </button>
      </div>
    </div>
  );
};

export default HouseMaps;
