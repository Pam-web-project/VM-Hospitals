import React from "react";
import Group from "../../../assets/Png/Group.png";
import Scan1 from "../../../assets/Png/Scan1.png";
import Plant from "../../../assets/Png/Plant.png";
import Facebook from "../../../assets/Png/Facebook.png";
import LinkedIn from "../../../assets/Png/LinkedIn.png";
import Twitter from "../../../assets/Png/Twitter.png";
import Instagram from "../../../assets/Png/Instagram.png";
import globe from "../../../assets/Png/globe.png";
import { MdKeyboardArrowDown } from "react-icons/md";
import Scan2 from "../../../assets/Png/Scan2.png";
import { FOOTER_CONSTANTS } from "../../constants/constants";

function Footer() {
  return (
    <div className=" relative md:h-[718px] max-w-[1400px] mx-auto bg-white overflow-hidden px-4 sm:px-8 lg:px-16">
      <div
        className="hidden sm:block absolute 
        -left-[600px] -top-[150px] w-[1100px] h-[750px] 
        xl:-left-[600px] xl:-top-[100px] xl:w-[1080px] xl:h-[680px]
        lg:-left-[400px] lg:-top-[70px] lg:w-[860px] lg:h-[620px] 
        md:-left-[190px] md:-top-[60px] md:w-[650px] md:h-[580px]
        rounded-full border-[1.11px] border-[#812DA4]"
      />
      <svg
        className="absolute -left-[150px] "
        width="666"
        height="456"
        viewBox="0 0 743 719"
      >
        <ellipse
          opacity="0.2"
          cx="247.876"
          cy="364.526"
          rx="494.663"
          ry="437.756"
          fill="url(#paint0_linear)"
        />
        <defs>
          <linearGradient
            id="paint0_linear"
            x1="-499.162"
            y1="340.525"
            x2="0.434683"
            y2="1083.46"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#812DA4" />
            <stop offset="1" stopColor="#F3D6FF" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 flex flex-wrap lg:flex-nowrap justify-between gap-12 mt-15 ">
        <div className="flex flex-col gap-10 ">
          <div className="flex items-start gap-4 ">
            <img src={Group} alt="Logo" className="w-13 h-13" />
            <div>
              <h1 className="text-2xl font-bold text-[#812DA4] ">
                {FOOTER_CONSTANTS.TITLE1}
              </h1>
              <p className="text-[#812DA4] font-bold text-sm ">
                {FOOTER_CONSTANTS.TITLE2}
              </p>
            </div>
          </div>

          <div className="flex ml-1 sm:flex-row gap-8 mt-5">
            {Object.values(FOOTER_CONSTANTS.LOCATIONS).map((loc, index) => (
              <div key={index} className="flex flex-col gap-2">
                <img
                  src={index === 0 ? Scan1 : Scan2}
                  alt={`QR ${loc.title}`}
                  className="w-[60px] h-[60px]"
                />
                <div className="text-[#812DA4] font-bold text-[15px]">
                  {loc.title}
                </div>
                <div className="text-[#404040] text-sm font-normal leading-[18px]">
                  {loc.address.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex  sm:flex-row gap-10 md:mt-20 mx-auto sm:ml-8 mt-10 md:ml-20 lg:ml-30">
          <div>
            <h3 className="text-[#812DA4] font-bold mb-3 text-sm">
              {FOOTER_CONSTANTS.COMPANY_HEADING}
            </h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
            </ul>
          </div>

          <div className="md:ml-6 lg:ml-20">
            <h3 className="text-[#812DA4] font-bold mb-3 text-sm ">
              {FOOTER_CONSTANTS.SERVICES_HEADING}
            </h3>
            <ul className="space-y-2 text-sm text-gray-500">
            <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
              <p>{FOOTER_CONSTANTS.COMPANY_DETAILS}</p>
            </ul>
          </div>
        </div>

        <div className="flex flex-col mx-auto items-center lg:items-end gap-4 md:mt-20 ">
          <div className="flex gap-4">
            {[Facebook, LinkedIn, Twitter, Instagram].map((icon, i) => (
              <div
                key={i}
                className="bg-[#812DA4] w-[32px] h-[32px] rounded-full flex items-center justify-center text-white"
              >
                <img src={icon} alt="social" />
              </div>
            ))}
          </div>

          <div className="relative w-45">
            <img
              src={globe}
              alt="globe"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
            />
            <select
              defaultValue="en"
              className="h-8 w-full pl-10 pr-8 rounded border border-[#8E44AD] text-sm font-semibold appearance-none focus:outline-none"
            >
              {FOOTER_CONSTANTS.LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-2 top-1/2 transform -translate-y-1/2 text-[#8E44AD] text-lg">
              <MdKeyboardArrowDown />
            </div>
          </div>

          <p className="text-[#8E44AD] text-sm font-medium mb-4  mr-8">
            {FOOTER_CONSTANTS.CONTACT_EMAIL}
          </p>

          <div
            className="relative 
                        top-0 left-1            
                       sm:-top-10 sm:left-2       
                        md:-top-12 md:left-10      
                        lg:-top-12 lg:left-6   
                        xl:-top-12 xl:left-20
                       "
          >
            <img src={Plant} className="w-[230px]" alt="Plant" />
          </div>
        </div>
       
      </div>
      <div className="absolute top-[400px] left-0 w-full h-[200px] bg-white block" />
     
    </div>
   
  );
}

export default Footer;
