import React, { useState } from "react";
import { products } from "../assets/assets";

const Wishlist = () => {
  // ✅ Demo wishlist (you can replace with localStorage later)
  const [wishlist, setWishlist] = useState(products);

  // ❌ Remove from wishlist
  const removeItem = (index) => {
    const updated = wishlist.filter((_, i) => i !== index);
    setWishlist(updated);
  };

  // 🛒 Move to cart (basic alert)
  const moveToCart = (item) => {
    alert(`${item.name} moved to cart`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">

          {wishlist.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border p-4 rounded-lg"
            >
              {/* LEFT */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt=""
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-500">
                    NPR {item.monthlyRent} / month
                  </p>
                </div>
              </div>

              {/* RIGHT BUTTONS */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => moveToCart(item)}
                  className="bg-black text-white px-4 py-1 rounded"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Wishlist;