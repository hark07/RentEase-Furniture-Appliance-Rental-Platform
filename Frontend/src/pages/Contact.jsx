import React from "react";
import contactImg from "../assets/MainBanner.jpg";
import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div>
          <img
            src={contactImg}
            className="w-full h-[400px] object-cover rounded-xl"
          />
        </div>

        {/* RIGHT DETAILS */}
        <div className="flex flex-col gap-5">

          <h1 className="text-3xl font-bold">Contact Us</h1>

          <div className="flex flex-col gap-3 text-gray-600">
            <div className="flex gap-2">
              <FaLocationDot /> Kathmandu, Nepal
            </div>
            <div className="flex gap-2">
              <FaPhone /> +977-9862460586
            </div>
            <div className="flex gap-2">
              <FaEnvelope /> harkdhami08@gmail.com
            </div>
          </div>

          {/* FORM */}
          <form className="flex flex-col gap-3">
            <input type="text" placeholder="Name" className="border p-2 rounded"/>
            <input type="email" placeholder="Email" className="border p-2 rounded"/>
            <textarea placeholder="Message" className="border p-2 rounded"/>
            <button className="bg-black text-white py-2 rounded">
              Send
            </button>
          </form>

        </div>
      </div>

      {/* ✅ GOOGLE MAP */}
      <div className="mt-10">
        <iframe
          src="https://www.google.com/maps?q=Kathmandu,Nepal&output=embed"
          width="100%"
          height="350"
          className="rounded-xl border"
          loading="lazy"
        ></iframe>
      </div>

    </div>
  );
};

export default Contact;