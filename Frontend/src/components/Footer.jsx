import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="max-w-7xl mx-auto border-t border-gray-300 mt-10">
      <div className="px-6 py-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              RentEstate
            </h2>
            <p className="text-sm text-gray-600 leading-6">
              Find your perfect rental home with ease. We provide affordable,
              flexible, and verified rental properties for students and
              professionals.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3">
              Company
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="hover:text-black cursor-pointer">About Us</li>
              <li className="hover:text-black cursor-pointer">Careers</li>
              <li className="hover:text-black cursor-pointer">Blog</li>
              <li className="hover:text-black cursor-pointer">Press</li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3">
              Explore
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="hover:text-black cursor-pointer">Apartments</li>
              <li className="hover:text-black cursor-pointer">Houses</li>
              <li className="hover:text-black cursor-pointer">Offices</li>
              <li className="hover:text-black cursor-pointer">Luxury Villas</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3">
              Support
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="hover:text-black cursor-pointer">Help Center</li>
              <li className="hover:text-black cursor-pointer">Contact Us</li>
              <li className="hover:text-black cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-black cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3">
              Contact
            </h3>
            <div className="text-sm text-gray-600 space-y-3">
              <p className="flex items-center gap-2">
                <FaMapMarkerAlt /> Kathmandu, Nepal
              </p>
              <p className="flex items-center gap-2">
                <FaPhoneAlt /> +977 9862460586
              </p>
              <p className="flex items-center gap-2">
                <FaEnvelope /> harkdhami08@gmail.com
              </p>
            </div>
          </div>
        </div>

        {/* Social + Bottom */}
        <div className="mt-10 border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Social Icons */}
          <div className="flex items-center gap-4 text-gray-700">
            <FaFacebookF className="cursor-pointer hover:text-black" />
            <FaXTwitter className="cursor-pointer hover:text-black" />
            <FaInstagram className="cursor-pointer hover:text-black" />
            <FaLinkedinIn className="cursor-pointer hover:text-black" />
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center md:text-right">
            © 2026 RentEstate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;