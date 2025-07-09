import Frame from "@src/assets/svg/Frame.svg";
import Vector from "@src/assets/pngs/Vector.png";
import { HERO_PAGE } from "@src/features/HomePageFeatures/constants/constants";
import Form from "@src/features/HomePageFeatures/components/HeroSection/Components/Form";
import "@src/features/HomePageFeatures/Styles/Hero.css";
import ImageComponent from "@src/features/HomePageFeatures/components/HeroSection/Components/ImageComponent";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function HeroSection() {
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div id="home" className="section-offset md:pt-[20px] mt-4">
      <div className="flex justify-center">
        <div className="max-w-[1440px] w-[85vw] mb-25">
          <div className="flex flex-col gap-5 lg:flex-row w-full">
            <div className="w-full lg:w-[60%] flex flex-col">
              <div className="sm:px-2 md:px-2 lg:pr-20">
                <p className="lg:text-5xl sm:text-4xl font-normal leading-snug text-[#404040]">
                  {HERO_PAGE.INTRO_TEXT}{" "}
                  <span className="text-[#812DA4]">
                    {HERO_PAGE.SUB_HEADING2}
                  </span>
                </p>

                <p className="lg:text-lg font-medium my-6 text-justify text-[#969696]">
                  {HERO_PAGE.SUB_HEADING}
                </p>

                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mb-6">
                  <button
                    className="text-white px-6 py-3 sm:px-4 sm:py-2 lg:px-6 lg:py-3 bg-[#812da4] shadow-xl/50 shadow-purple-500/50 rounded-2xl cursor-pointer flex items-center gap-3 text-sm sm:text-base hover:scale-104 transition duration-600 ease-in-out"
                    onClick={() => navigate("/bookingappointment")}
                  >
                    {HERO_PAGE.BOOKING_BUTTON}
                    <img src={Vector} alt="Arrow Icon" className="h-4 w-6" />
                  </button>
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => setShowVideo(true)}
                  >
                    <img
                      src={Frame}
                      alt="Frame"
                      className="h-12 w-12 sm:h-14 sm:w-14 hover:scale-104 transition duration-600 ease-in-out"
                    />
                    <p className="text-sm sm:text-md font-medium">
                      {HERO_PAGE.VIDEOS}
                    </p>
                  </div>
                </div>

                <div className="flex lg:gap-3">
                  <p className="text-md font-md text-gray-800">
                    {HERO_PAGE.SUB_HEADING3}
                  </p>
                  <p
                    className="text-md font-semibold text-[#812DA4] cursor-pointer"
                    onClick={() => navigate("/signup")}
                  >
                    {HERO_PAGE.SIGN_UP}
                  </p>
                </div>
              </div>

              <div className="lg:hidden flex justify-center items-center my-6">
                <ImageComponent
                  alt="Hospital"
                  className="w-2/3 max-w-xs h-auto object-contain"
                />
              </div>

              <Form />
            </div>

            <div className="hidden lg:flex w-full lg:w-[40%] justify-center items-center hover:scale-107 transition duration-600 ease-in-out">
              <ImageComponent
                alt="Hospital"
                className="w-full max-w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {showVideo && (
        <div className="fixed inset-0 z-50 bg-white/30 backdrop-blur-md flex items-center justify-center px-2 md:px-6 py-4 md:py-8">
          <div className="bg-[#812da4]/40 backdrop-blur-lg rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-2 sm:p-4 relative">
            <button
              onClick={() => setShowVideo(false)}
              aria-label="Close video"
              className="w-8 h-8 flex items-center justify-center absolute top-1 right-1 text-gray-600 hover:text-black text-2xl bg-white border rounded-full z-10 cursor-pointer"
            >
              &times;
            </button>
            <div className="relative w-full aspect-video max-h-[80vh]">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/UaOs-1Bni9c?autoplay=1"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HeroSection;
