import React from "react";
import { products } from "../assets/assets";

const Product = () => {
  return (
    <div className="max-w-7xl mx-auto py-5">
      {/* Breadcrumb */}
      <div className="flex gap-1 mb-5 text-sm">
        <span className="text-gray-500">Home</span> /
        <span className="text-black font-semibold">Products</span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <p className="text-2xl font-bold">All</p>
        <p className="text-2xl font-bold text-red-500">Products</p>
        <div className="h-[4px] w-16 bg-red-500 rounded-full"></div>
      </div>

      {/* Products Grid */}
            <div className="grid grid-cols-4 gap-5">
              {products.map((product, index) => (
                <div
                  key={index}
                  className="border border-gray-400 rounded-md hover:shadow-lg transition flex flex-col"
                  style={{ width: "100%", height: "350px" }} // Fixed height
                >
                  {/* Product Image */}
                  <div className="flex items-center justify-center h-48 overflow-hidden p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-md hover:scale-105 transition duration-300"
                    />
                  </div>
      
                  {/* Product Info */}
                  <div className="mt-3 flex flex-col justify-between px-4 pb-4">
                    <div>
                      <h2 className="text-lg font-semibold">{product.name}</h2>
                      <p className="text-xs text-gray-500">{product.category}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-5 mt-2">
                        <p className="text-sm font-bold">${product.monthlyRent}</p>
                        <p className="text-sm text-gray-400 font-normal line-through">
                          ${product.securityDeposit}
                        </p>
                      </div>
                      <button className="border w-full py-2 mt-3 font-semibold rounded-md cursor-pointer hover:bg-red-500 hover:text-white transition">
                        View Product
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
    </div>
  );
};

export default Product;
