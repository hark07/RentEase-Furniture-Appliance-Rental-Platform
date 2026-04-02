import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { recentplacesels } from "../assets/assets";

const RecentPlaceSels = () => {
  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <p className="text-2xl font-bold">Recent places</p>
        <p className="text-2xl font-bold text-red-500">for sale</p>
        <div className="h-[4px] w-20 bg-red-500 rounded-full"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-5">
        {recentplacesels.map((item, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-md hover:shadow-lg transition flex flex-col"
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
                  <p className="text-xs font-semibold">
                    {item.beds} Beds
                  </p>
                  <p className="text-xs font-semibold">
                    {item.baths} Baths
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPlaceSels;