import React from "react";
import Hospital_video from "@src/assets/videos/0_Medical_Hospital_1920x1080.mp4";
import Button from "@src/components/common/Button";
import { GIT } from "@src/features/HomePageFeatures/Constants/constants.js";
import { useNavigate } from "react-router-dom";

const GetInTouch = () => {
  const navigate = useNavigate();

  return (
    <section
      id="contact"
      className="section-offset w-full p-2 sm:p-4 bg-transparent"
    >
      <div
        className="relative w-full overflow-hidden flex justify-center items-center
                   h-[240px] sm:h-[300px] md:h-[450px] lg:h-[550px] xl:h-[650px]"
      >
        <div className="relative w-full h-full mx-auto overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={Hospital_video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/10 z-10" />

          <div className="relative z-20 w-full h-full flex flex-col justify-center items-center text-white gap-4 px-4 sm:px-6 md:px-10 text-center">
            <header className="w-full max-w-[90%] sm:max-w-xl md:max-w-2xl lg:max-w-3xl">
              <h2 className="text-[10px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-medium tracking-wide break-words">
                {GIT.GET_IN_TOUCH}
              </h2>
              <h1 className="text-sm sm:text-base md:text-xl lg:text-3xl xl:text-4xl font-semibold leading-snug mt-2 break-words">
                {GIT.TAG1}
                <span className="block mt-1">{GIT.TAG2}</span>
              </h1>
            </header>

            <Button
              onClick={() => navigate("/contactus")}
              title="Contact Us"
              className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-semibold px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 border-2 border-white rounded-[20px] mt-4 transition duration-350 hover:bg-white hover:text-black"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
