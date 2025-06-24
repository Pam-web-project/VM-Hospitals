import Image1 from "@src/assets/png/Image1.png";
import CompassionateApproach from "@src/features/HomePageFeatures/components/AboutPage/CompassionateApproach.jsx";
import Button from "@src/features/HomePageFeatures/components/AboutPage/Button.jsx";
import MedicalCare from "@src/features/HomePageFeatures/components/AboutPage/MedicalCare.jsx";
import PersonalizedCare from "@src/features/HomePageFeatures/components/AboutPage/PersonalizedCare.jsx";
import { motion } from "framer-motion";
import arrowIcon from "@src/assets/svg/arrowIcon.svg";
import { ABOUTUS } from "@src/features/HomePageFeatures/constants/AboutConstant";

function About() {
  return (
    <div id="about" className="section-offset overflow-x-hidden">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center"
      >
        <div className="max-w-[1440px]  flex flex-col   items-center mt-20 lg:flex-row gap-10  p-5">
          <div className="w-full lg:w-3/5 flex  flex-col gap-5 z-10 ">
            <div className="flex flex-col sm:flex-row items-center ml-2 justify-between w-full gap-4 sm:gap-8 z-50">
              <CompassionateApproach />
              <div className="mt-2 sm:mt-0">
                <Button />
              </div>
            </div>
            <div className="relative w-full -top-10 h-auto lg:h-[500px] flex flex-col items-center sm:items-center">
              <div className="hidden sm:flex  absolute -right-5 top-0 z-50 flex-col h-full items-center justify-center">
                <MedicalCare />
              </div>
              <div className="w-full sm:w-[90%] md:w-[80%] rounded-[30px] overflow-hidden z-0 mt-4 mx-auto">
                <img
                  src={Image1}
                  alt="hospitals"
                  className="w-full h-auto object-contain bg-[#F2E8F7]"
                />
              </div>
            </div>
            <div className="relative z-30 mt-6 -top-50 sm:mt-8 lg:mt-10 px-4 sm:px-6">
              <PersonalizedCare />
            </div>
          </div>
          <div className="w-full lg:w-3/5 flex flex-col  sm:mb-60  items-start gap-4  p-4  sm:p-6 lg:p-8">      
            <div className="flex flex-col mt-2 items-start gap-3 w-full">
              <div className="w-20 h-px border border-[#878787]"></div>
              <h2 className="text-base sm:text-lg md:text-xl font-medium text-gray-800 tracking-widest">
                {ABOUTUS.ABOUT_HEADING}
              </h2>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-poppins text-[var(--color-secondary-purple)]">
                {ABOUTUS.ABOUT_HOSPITAL_NAME}
              </h3>
            </div>         
            <div className="flex flex-col items-start gap-6 w-full">
              <p className="text-sm sm:text-base font-Poppins text-[#403E3E] tracking-wide">
                {ABOUTUS.ABOUT_HOSPITAL_DESCRIBES}
              </p>
              <ul className="text-sm sm:text-base text-[#525252] grid gap-3 sm:gap-4 pl-4">
                <li className="flex items-start gap-2">
                  <img src={arrowIcon} alt="arrowIcon" className="mt-[2px]" />
                  {ABOUTUS.ABOUT_KEYS_POINT1}
                </li>
                <li className="flex items-start gap-2">
                  <img src={arrowIcon} alt="arrowIcon" className="mt-[2px]" />
                  {ABOUTUS.ABOUT_KEYS_POINT2}
                </li>
                <li className="flex items-start gap-2">
                  <img src={arrowIcon} alt="arrowIcon" className="mt-[2px]" />
                  {ABOUTUS.ABOUT_KEYS_POINT3}
                </li>
                <li className="flex items-start gap-2">
                  <img src={arrowIcon} alt="arrowIcon" className="mt-[2px]" />
                  {ABOUTUS.ABOUT_KEYS_POINT4}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default About;