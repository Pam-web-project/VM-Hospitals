import React from "react";
import "@src/pages/ErrorPage/ErrorPage.css";
import { ERROR_PAGE } from "@src/features/HomePageFeatures/constants/constants";

const ErrorPage = () => {
  return (
    <div className="w-full h-screen p-2 bg-error-purple flex items-center justify-center">
      <div className="w-full h-full bg-error-purple rounded-lg flex flex-col items-center justify-center text-center relative overflow-hidden p-2">
        <div className="orbit-container border-2 border-secondary-purple rounded-full shadow-md flex items-center justify-center relative">
          <div className="z-10 flex flex-col items-center justify-center text-center">
            <div className="text-[48px] sm:text-[64px] lg:text-[96px] font-black leading-none text-secondary-purple drop-shadow-[2px_2px_8px_rgba(142,68,173,0.3)] break-words">
              {ERROR_PAGE.ERROR_CODE}
            </div>
            <div className="text-xs sm:text-sm lg:text-lg uppercase font-semibold tracking-wider text-secondary-purple break-words">
              {ERROR_PAGE.ERROR}
            </div>
          </div>

          <div className="orbit-spin">
            <div className="orbit-dot dot-top" />
            <div className="orbit-dot dot-right" />
            <div className="orbit-dot dot-bottom" />
            <div className="orbit-dot dot-left" />
          </div>
        </div>

        <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold mt-6 mb-2 text-secondary-purple break-words px-2">
          {ERROR_PAGE.PAGENOTFOUND}
        </h1>
        <p className="text-black text-sm sm:text-base lg:text-lg mt-1 max-w-xs sm:max-w-md break-words px-2">
          {ERROR_PAGE.OOPS}
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;
