import React, { useState } from "react";
import { products } from "../assets/assets";

const Cart = () => {
  // ✅ Add quantity to products
  const [cartItems, setCartItems] = useState(
    products.map((item) => ({ ...item, quantity: 1 }))
  );

  // ➕ Increase quantity
  const increaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].quantity += 1;
    setCartItems(updated);
  };

  // ➖ Decrease quantity
  const decreaseQty = (index) => {
    const updated = [...cartItems];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setCartItems(updated);
    }
  };

  // ❌ Remove item
  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
  };

  // 💰 Total Price
  const total = cartItems.reduce(
    (acc, item) => acc + item.monthlyRent * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="flex flex-col gap-6">

          {cartItems.map((item, index) => (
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

              {/* MIDDLE: Quantity */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(index)}
                  className="px-3 py-1 border rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQty(index)}
                  className="px-3 py-1 border rounded"
                >
                  +
                </button>
              </div>

              {/* RIGHT */}
              <div className="text-right">
                <p className="font-semibold">
                  NPR {item.monthlyRent * item.quantity}
                </p>
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* TOTAL */}
          <div className="flex justify-between items-center mt-6 border-t pt-4">
            <h2 className="text-xl font-bold">Total:</h2>
            <h2 className="text-xl font-bold text-green-600">
              ${total}
            </h2>
          </div>

          {/* CHECKOUT BUTTON */}
          <button className="bg-black text-white py-3 rounded-lg mt-4">
            Proceed to Checkout
          </button>

        </div>
      )}
    </div>
  );
};

export default Cart;