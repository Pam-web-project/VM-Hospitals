import Group from "@src/assets/Png/Group.png";
import Scan1 from "@src/assets/Png/Scan1.png";
import Plant from "@src/assets/Png/Plant.png";
import Facebook from "@src/assets/Png/Facebook.png";
import LinkedIn from "@src/assets/Png/LinkedIn.png";
import Twitter from "@src/assets/Png/Twitter.png";
import Instagram from "@src/assets/Png/Instagram.png";
import globe from "@src/assets/Png/globe.png";
import { MdKeyboardArrowDown } from "react-icons/md";
import Scan2 from "@src/assets/Png/Scan2.png";
import { FOOTER_CONSTANTS } from "@src/components/constants/constants";

function Footer() {
  return (
    <div className="relative max-[w-1440px] md:h-100 h-350 fixed w-full mx-auto bg-white overflow-hidden px-4 sm:px-8 lg:px-16">
      <div
        className="hidden sm:block absolute 
        -left-[600px] -top-[150px] w-[1100px] h-[750px] 
        xl:-left-[600px] xl:-top-[100px] xl:w-[1080px] xl:h-[680px]
        lg:-left-[400px] lg:-top-[70px] lg:w-[860px] lg:h-[620px] 
        md:-left-[190px] md:-top-[60px] md:w-[650px] md:h-[580px]
        rounded-full border-[1.11px] border-primary-purple"
      />
      <svg
        className="absolute -left-[150px]"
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
            <stop stopColor="var(--color-primary-purple)" />
            <stop offset="1" stopColor="var(--color-light-purple)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 flex flex-wrap lg:flex-nowrap justify-between gap-12 mt-15 ">
        <div className="flex flex-col gap-10 ">
          <div className="flex items-start gap-4 ">
            <img src={Group} alt="Logo" className="w-13 h-13" />
            <div>
              <h1 className="text-2xl font-bold text-primary-purple">
                {FOOTER_CONSTANTS.TITLE1}
              </h1>
              <p className="text-sm font-bold text-primary-purple">
                {FOOTER_CONSTANTS.TITLE2}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 mt-5 ">
            {Object.values(FOOTER_CONSTANTS.LOCATIONS).map((loc, index) => (
              <div key={index} className="flex flex-col gap-2 ">
                <img
                  src={index === 0 ? Scan1 : Scan2}
                  alt={`QR ${loc.title}`}
                  className="w-[60px] h-[60px]"
                />
                <div className="font-bold text-[15px] text-primary-purple">
                  {loc.title}
                </div>
                <div className="text-sm font-medium leading-[18px] text-gray ">
                  {loc.address.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 mt-10 md:mt-20 mx-auto sm:ml-8 md:ml-20 lg:ml-30">
          <div>
            <h3 className="font-bold mb-3 text-sm text-primary-purple">
              {FOOTER_CONSTANTS.COMPANY_HEADING}
            </h3>
            <ul className="space-y-2 text-sm text-light-gray">
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
            </ul>
          </div>

          <div className="md:ml-6 lg:ml-20">
            <h3 className="font-bold mb-3 text-sm text-primary-purple">
              {FOOTER_CONSTANTS.SERVICES_HEADING}
            </h3>
            <ul className="space-y-2 text-sm text-light-gray">
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
              <li>{FOOTER_CONSTANTS.COMPANY_DETAILS}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col mx-auto items-center lg:items-end gap-4 mt-10 md:mt-20">
          <div className="flex gap-4">
            {[Facebook, LinkedIn, Twitter, Instagram].map((icon, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-primary-purple text-white"
              >
                <img src={icon} alt="social" />
              </div>
            ))}
          </div>

          <div className="relative w-[180px]">
            <img
              src={globe}
              alt="globe"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
            />
            <select
              defaultValue="en"
              className="h-8 w-full pl-10 pr-8 rounded border border-primary-purple text-sm font-semibold appearance-none focus:outline-none"
            >
              {FOOTER_CONSTANTS.LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-lg text-gray">
              <MdKeyboardArrowDown />
            </div>
          </div>

          <p className="text-sm font-medium mb-4 mr-2 text-primary-purple ">
            {FOOTER_CONSTANTS.CONTACT_EMAIL}
          </p>

          <div
            className="relative 
                       top-0 left-1            
                       sm:-top-10 sm:left-2       
                       md:-top-12 md:left-10      
                       lg:-top-12 lg:left-6   
                       xl:-top-12 xl:left-20"
          >
            <img src={Plant} className="w-[230px]" alt="Plant" />
          </div>
        </div>
      </div>
      <div className="absolute top-[400px] left-0 w-full h-[200px] bg-white" />
    </div>
  );
}

export default Footer;
