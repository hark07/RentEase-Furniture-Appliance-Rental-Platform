import React, { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import { BiCategory } from "react-icons/bi";

const Navbar = () => {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();

  const categories = [
    {
      name: "Furniture",
      items: ["Bed", "Sofa", "Table", "Chair", "Wardrobe"],
    },
    {
      name: "Appliances",
      items: [
        "Fridge",
        "Washing Machine",
        "Microwave",
        "Air Conditioner",
        "Heater",
      ],
    },
    {
      name: "Electronics",
      items: ["Laptop", "Smartphone", "Tablet", "Camera", "Headphones"],
    },
    {
      name: "Decor",
      items: ["Lamp", "Rug", "Curtains", "Wall Art", "Vase"],
    },
    {
      name: "Kitchenware",
      items: [
        "Cookware Set",
        "Blender",
        "Toaster",
        "Coffee Maker",
        "Dinner Set",
      ],
    },
  ];

  return (
    <div className="bg-white shadow-md">
      <nav className="max-w-7xl mx-auto py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            RentEase
          </Link>

          {/* Category Dropdown */}
          <div className="relative">
            <div
              className="flex items-center gap-2 border p-2 rounded-md cursor-pointer"
              onClick={() => setCategoryOpen(!categoryOpen)}
            >
              <BiCategory size={20} />
              <p className="font-semibold">Browse Category</p>
            </div>

            {categoryOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border shadow-lg rounded-md z-50">
                {categories.map((cat, index) => (
                  <div
                    key={index}
                    className="p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <p
                      className="font-semibold"
                      onClick={() =>
                        setActiveCategory(
                          activeCategory === cat.name ? null : cat.name,
                        )
                      }
                    >
                      {cat.name}
                    </p>

                    {/* Show sub-items only if this category is active */}
                    {activeCategory === cat.name && (
                      <div className="pl-4 mt-1">
                        {cat.items.map((item, i) => (
                          <p key={i} className="text-sm hover:text-red-500">
                            {item}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Other Navbar sections */}
          <div className="flex items-center border border-gray-400 px-3 py-2 rounded-md gap-2 bg-white flex-grow max-w-sm">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full outline-none text-sm"
            />
            <CiSearch size={20} className="text-gray-500 cursor-pointer" />
          </div>

          <div className="flex items-center gap-5">
            <p onClick={() => navigate("/")} className="font-semibold hover:text-gray-700 transition cursor-pointer">
              Home
            </p>
            <p onClick={() => navigate("/product")} className="font-semibold hover:text-gray-700 transition cursor-pointer">
              Products
            </p>
            <p onClick={() => navigate("/myRentals")} className="font-semibold hover:text-gray-700 transition cursor-pointer">
              My Rentals
            </p>
            <p onClick={() => navigate("/contact")} className="font-semibold hover:text-gray-700 transition cursor-pointer">
              Contact
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div onClick={() => navigate("/cart")} className="flex items-center justify-center border border-gray-400 p-2 rounded-full">
              <FiShoppingCart
                size={20}
                className="hover:scale-105 transition"
              />
            </div>
            <div onClick={() => navigate("/wishList")} className="flex items-center justify-center border border-gray-400 p-2 rounded-full">
              <FaHeart size={20} className="hover:scale-105 transition" />
            </div>
            <div onClick={() => navigate("/login")} className="flex items-center justify-center border border-gray-400 p-2 rounded-full">
              <CgProfile size={20} className="hover:scale-105 transition" />
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
