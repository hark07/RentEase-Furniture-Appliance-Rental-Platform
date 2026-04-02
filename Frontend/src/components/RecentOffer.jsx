import React from "react";
import { recentOffer } from "../assets/assets";
import { FaLocationDot } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const RecentOffer = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <p className="text-2xl font-bold">Recent places</p>
        <p className="text-2xl font-bold text-red-500">for rent</p>
        <div className="h-[4px] w-20 bg-red-500 rounded-full"></div>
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
              <div onClick={()=> navigate("/product/123")} className="cursor-pointer">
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
                <p className="text-xs font-bold">
                  {recentOffer.beds} Beds
                </p>
                <p className="text-xs font-bold">
                  {recentOffer.baths} Baths
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentOffer;
