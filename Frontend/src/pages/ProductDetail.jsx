import React, { useState } from "react";

// Product Images
import img1 from "../assets/KathmanduHome.jpg";
import img2 from "../assets/CityHeights.jpg";
import img3 from "../assets/LakeViewHome.jpg";
import img4 from "../assets/MainBanner.jpg";

// User Images
import user1 from "../assets/Harish.png";
import user2 from "../assets/Janak.jpeg";
import user3 from "../assets/men32.jpg.png";

import { recentOffer, assets } from "../assets/assets";
import { FaLocationDot } from "react-icons/fa6";
import { IoBedOutline } from "react-icons/io5";
import { LiaBathSolid } from "react-icons/lia";

const ProductDetail = () => {
  const images = [img1, img2, img3, img4];
  const [mainImage, setMainImage] = useState(images[0]);

  const item = recentOffer[0];

  // ✅ User Reviews
  const userReviews = [
    {
      name: "Harish Dhami",
      image: user1,
      comment: "Loved this place! Very cozy and well-located.",
      rating: 5,
    },
    {
      name: "Jank Saud",
      image: user2,
      comment: "Good value for the price, but a bit noisy at night.",
      rating: 4,
    },
    {
      name: "Hark Dhami",
      image: user3,
      comment: "Spacious and clean. Highly recommend!",
      rating: 5,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto mt-5 px-4">

      {/* Breadcrumb */}
      <div className="flex gap-1 mb-8 text-sm">
        <span className="text-gray-400">Home</span> /
        <span className="text-gray-400">Products</span> /
        <span className="font-bold">{item.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-8">

        {/* LEFT: Images */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover cursor-pointer border rounded ${
                  mainImage === img ? "border-black" : ""
                }`}
                alt=""
              />
            ))}
          </div>

          <img
            src={mainImage}
            className="flex-1 max-h-[500px] object-cover rounded-lg"
            alt=""
          />
        </div>

        {/* RIGHT: Details */}
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold">{item.name}</h1>

          <p className="text-gray-500">{item.description}</p>

          {/* Location */}
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <FaLocationDot className="text-green-500" />
            {item.location}
          </div>

          {/* ⭐ Product Rating */}
          <div className="flex gap-1 mt-2">
            {[1,2,3,4,5].map((star) => (
              <img
                key={star}
                src={
                  star <= Math.floor(item.rating)
                    ? assets.Star
                    : star === Math.ceil(item.rating) && item.rating % 1 !== 0
                    ? assets.HalfStar
                    : ""
                }
                className="w-4 h-4"
                alt=""
              />
            ))}
          </div>

          {/* Price */}
          <p className="text-green-600 font-semibold">
            NPR {item.monthlyRent * 1000} / month
          </p>

          {/* Beds & Baths */}
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <IoBedOutline /> Beds: {item.beds}
            </div>
            <div className="flex items-center gap-1">
              <LiaBathSolid /> Baths: {item.baths}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-4">
            <button className="bg-black text-white px-6 py-2 rounded">
              Rent Now
            </button>
            <button className="border px-6 py-2 rounded">
              Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* ✅ USER REVIEWS */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">User Reviews</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {userReviews.map((review, index) => (
            <div
              key={index}
              className="flex gap-4 p-4 border rounded-lg"
            >
              {/* User Image */}
              <img
                src={review.image}
                className="w-12 h-12 rounded-full object-cover"
                alt=""
              />

              {/* Content */}
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{review.name}</h3>

                  {/* ⭐ Review Rating */}
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map((star) => (
                      <img
                        key={star}
                        src={star <= review.rating ? assets.Star : ""}
                        className="w-4 h-4"
                        alt=""
                      />
                    ))}
                  </div>
                </div>

                <p className="text-gray-600 text-sm">
                  {review.comment}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ProductDetail;