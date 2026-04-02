import React from "react";
import { Navigate } from "react-router-dom";
import { recentOffer, recentplacesels } from "../assets/assets";
import { FaLocationDot } from "react-icons/fa6";

const MyRentals = () => {
  return (
    <div className="max-w-7xl mx-auto my-5">
      {/* Breadcrumb */}
      <div className="flex gap-1 mb-5 text-sm">
        <span className="text-gray-500">Home</span> /
        <span className="text-black font-semibold">My Rentals</span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <p className="text-2xl font-bold">All</p>
        <p className="text-2xl font-bold text-red-500">Rentals</p>
        <div className="h-[4px] w-16 bg-red-500 rounded-full"></div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-4 gap-5">
        {recentOffer.map((recentOffer, index) => (
          <div
            key={index}
            className="border border-gray-400 rounded-md hover:shadow-lg transition flex flex-col"
            style={{ width: "100%", height: "350px" }}
          >
            {/* Product Image */}
            <div className="flex items-center justify-center h-48 overflow-hidden p-4">
              <img
                src={recentOffer.image}
                alt={recentOffer.name}
                className="w-full h-full object-cover rounded-md hover:scale-105 transition duration-300"
              />
            </div>

            {/* Product Info */}
            <div className="mt-3 flex flex-col justify-between px-4 pb-4">
              <div
                onClick={() => Navigate("/product/123")}
                className="cursor-pointer"
              >
                <h2 className="text-lg font-semibold">{recentOffer.name}</h2>
                <div className="flex items-center gap-1 mt-1">
                  <FaLocationDot size={14} className="text-green-500" />
                  <p className="text-sm text-gray-500">
                    {recentOffer.location}
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {recentOffer.description}
                </p>
              </div>
              <p className="text-sm font-bold text-gray-500 mt-2">
                ${recentOffer.monthlyRent} /month
              </p>

              <div className="flex items-center gap-4 mt-2">
                <p className="text-xs font-bold">{recentOffer.beds} Beds</p>
                <p className="text-xs font-bold">{recentOffer.baths} Baths</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-5 mt-5">
        {recentplacesels.map((item, index) => (
          <div
            key={index}
            className="border border-gray-400 rounded-md hover:shadow-lg transition flex flex-col"
            style={{ height: "380px" }}
          >
            {/* Image */}
            <div className="h-44 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between flex-1 p-4">
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>

                {/* Location */}
                <div className="flex items-center gap-1 mt-1">
                  <FaLocationDot size={14} className="text-green-500" />
                  <p className="text-sm text-gray-500">{item.location}</p>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {item.description}
                </p>

                {/* Area + Type */}
                <p className="text-xs text-gray-400 mt-1">
                  {item.area} • {item.type}
                </p>
              </div>

              {/* Bottom Section */}
              <div>
                {/* Price */}
                <p className="text-lg font-bold text-red-500 mt-2">
                  ${item.price.toLocaleString()}
                </p>

                {/* Beds & Baths */}
                <div className="flex items-center gap-4 mt-2">
                  <p className="text-xs font-semibold">{item.beds} Beds</p>
                  <p className="text-xs font-semibold">{item.baths} Baths</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyRentals;
