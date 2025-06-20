import React from "react";
import "@src/pages/ErrorPage/ErrorPage.css";
import { ERROR_PAGE } from "@src/features/HomePageFeatures/Constants/constants";

const ErrorPage = () => {
  return (
    <div className="w-full max-w-[1440px] mx-auto min-h-[calc(100vh-100px)] my-10 px-4 sm:px-6 lg:px-12 flex flex-col items-center justify-center text-center bg-[#FCE6FF] relative overflow-hidden rounded-xl shadow-md">
      <div className="w-[280px] sm:w-[320px] h-[280px] sm:h-[320px] mb-10 relative flex flex-col items-center justify-center border-4 border-[#8E44AD] rounded-full shadow-xl bg-white">
        <div className="text-[96px] sm:text-[120px] font-black leading-none text-[#8E44AD] drop-shadow-[2px_2px_10px_rgba(142,68,173,0.4)]">
          {ERROR_PAGE.ERROR_CODE}
        </div>
        <div className="text-lg sm:text-xl uppercase font-semibold tracking-wider -mt-2.5 text-[#8E44AD]">
          {ERROR_PAGE.ERROR}
        </div>
        <div className="absolute inset-0 orbit-spin">
          <div className="absolute w-3 h-3 bg-[#8E44AD] rounded-full left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-3 h-3 bg-[#8E44AD] rounded-full right-0 top-1/2 translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-3 h-3 bg-[#8E44AD] rounded-full left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2" />
          <div className="absolute w-3 h-3 bg-[#8E44AD] rounded-full left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
      <h1 className="text-3xl sm:text-5xl font-bold mb-2 text-[#8E44AD]">
        {ERROR_PAGE.PAGENOTFOUND}
      </h1>
      <p className="text-gray-900 text-lg sm:text-2xl mt-2 mb-6 max-w-md">
        {ERROR_PAGE.OOPS}
      </p>
    </div>
  );
};

export default ErrorPage;
