import React from "react";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <div className="max-w-7xl mx-auto py-2">
      <div
        className="w-full h-[500px] flex items-center justify-between rounded-lg"
        style={{
          backgroundImage: `url(${assets.MainBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="text-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <img src={assets.Logo} alt="Logo" className="w-14 h-12" />
            <div className="flex flex-col items-start">
              <p className="text-xl font-bold">LimitLess</p>
              <p className="text-lg font-semibold">By RentMojo</p>
            </div>
          </div>
          <h1 className="text-3xl font-bold">
            Endless Options, One Rent!
            <br />
            <span className="font-semibold">
              Furnish your whole home in one go.
            </span>
          </h1>
          <p className="mt-2 text-lg font-semibold">
            Starting at <span className="font-bold">$2,499/</span>Month
          </p>

          <button className="font-semibold bg-white text-black py-2 px-8 rounded-full mt-8">
            Rent Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
