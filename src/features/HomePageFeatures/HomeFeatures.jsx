import Frame from "../../assets/Frame.svg";
import Vector from "../../assets/Vector.png";
import { HERO_PAGE } from "../../features/HomePageFeatures/Constants/constants";
import Form from "./Components/Form";
import "./Styles/Hero.css";
import ImageComponent from "../HomePageFeatures/Components/ImageComponent";


function HomeFeatures() {
  return (
<div className=" w-full sm:px-4 xs:px-8 md:px-8 lg:px-10 xl:px-12 2xl:px-36">
  <div className="flex flex-col lg:flex-row w-full">
    

    <div className="w-full lg:w-[60%] pt-8 flex flex-col">
      
      
      <div className="sm:px-2 md:px-2 lg:px-12">
        <p className="lg:text-5xl sm:text-4xl font-normal leading-snug" style={{ color: "rgba(64, 64, 64, 1)" }}>
          {HERO_PAGE.INTRO_TEXT}{" "}
          <span style={{ color: "rgba(129, 45, 164, 1)" }}>
            {HERO_PAGE.SUB_HEADING2}
          </span>
        </p>

        <p className="lg:text-lg  font-medium my-6 text-justify" style={{ color: "rgba(150, 150, 150, 1)" }}>
          {HERO_PAGE.SUB_HEADING}
        </p>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mb-6">
          <button className="text-white px-6 py-3 sm:px-4 sm:py-2 lg:px-6 lg:py-3 bg-purple-900 shadow-xl/50 shadow-purple-500/50 rounded-2xl cursor-pointer flex items-center gap-3 text-sm sm:text-base" style={{ backgroundColor: "rgba(129, 45, 164, 1)" }}>
            {HERO_PAGE.BOOKING_BUTTON}
            <img src={Vector} alt="Arrow Icon" className="h-4 w-6" />
          </button>

          <div className="flex items-center gap-2">
            <img src={Frame} alt="Frame" className="h-12 w-12 sm:h-14 sm:w-14 cursor-pointer" />
            <p className="text-sm sm:text-md font-medium">{HERO_PAGE.VIDEOS}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <p className="text-md font-md text-gray-800">{HERO_PAGE.SUB_HEADING3}</p>
          <p className="text-md font-md text-purple-700 cursor-pointer">{HERO_PAGE.SIGN_UP}</p>
        </div>
      </div>

      
      <div className="lg:hidden flex justify-center items-center my-6">
        <ImageComponent alt="Hospital" className="w-2/3 max-w-xs h-auto object-contain" />
      </div>

  
      <Form />
    </div>

   
    <div className="hidden lg:flex w-full lg:w-[40%] justify-center items-center py-8">
      <ImageComponent alt="Hospital" className="w-full max-w-full h-auto object-contain" />
    </div>

  </div>
</div>

  );
}

export default HomeFeatures;
