import React from "react";
import { categories } from "../assets/assets";
import { IoMdArrowBack } from "react-icons/io";
import { IoArrowForwardOutline } from "react-icons/io5";


const categoryData = [
  {
    name: "Furniture",
    image: categories.Furniture,
  },
  {
    name: "Appliances",
    image: categories.Appliances,
  },
  {
    name: "Electronics",
    image: categories.Electronics,
  },
  {
    name: "Decor",
    image: categories.Decor,
  },
  {
    name: "Kitchenware",
    image: categories.Kitchenware,
  },
  {
    name: "Outdoor",
    image: categories.Outdoor,
  },
];

const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      {/* Heading */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <p className="text-2xl font-bold">More</p>
          <p className="text-2xl font-bold text-red-500">Categories</p>
          <div className="h-[4px] w-20 bg-red-500 rounded-full"></div>
        </div>
        {/* Arrow */}
        <div className="flex items-center gap-5">
          <div className="border border-gray-200 p-1 hover:bg-gray-400 rounded-full transition">
            <IoMdArrowBack size={20} className="hover:text-white transition"/>
          </div>
          <div className="border border-gray-200 p-1 hover:bg-gray-400 rounded-full transition">
            <IoArrowForwardOutline size={20} className="hover:text-white transition"/>
          </div>
        </div>
      </div>

      {/* Category Boxes */}
      <div className="grid grid-cols-6 gap-6">
        {categoryData.map((cat, index) => (
          <div
            key={index}
            className="border border-gray-200 p-4 rounded-lg shadow hover:shadow-lg cursor-pointer transition flex flex-col items-center"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-24 h-24 object-contain rounded-md mb-3 hover:scale-105 transition"
            />
            <p className="text-lg font-semibold">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
