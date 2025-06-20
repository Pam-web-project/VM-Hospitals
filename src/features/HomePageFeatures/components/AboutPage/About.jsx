import Image1 from "@src/assets/png/Image1.png";
import CompassionateApproach from "@src/features/HomePageFeatures/components/AboutPage/CompassionateApproach.jsx";
import Button from "@src/features/HomePageFeatures/components/AboutPage/Button.jsx";
import MedicalCare from "@src/features/HomePageFeatures/components/AboutPage/MedicalCare.jsx";
import PersonalizedCare from "@src/features/HomePageFeatures/components/AboutPage/PersonalizedCare.jsx";
import { motion } from "framer-motion";
import arrowIcon from "@src/assets/svg/arrowIcon.svg";
import { ABOUTUS } from "@src/features/HomePageFeatures/constants/AboutConstant";
import { Element } from "react-scroll";

function About() {
  return (
    <>
      <Element name="about">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="max-w-[1440px] mx-auto ml-5  flex flex-col items-center"
        >
          <section className="max-w-[1440px] h-[790px]  flex relative gap-10  items-center">
            <div className="relative w-[800px] h-[700px] flex flex-col gap-4 z-10  ml-3">
              <div className="flex justify-between items-center w-full z-50">
                <div>
                  <CompassionateApproach />
                </div>
                <div className="mr-25 mt-3">
                  <Button />
                </div>
              </div>
              <div className="relative w-[700px] h-[600px] z-0 -top-6 -right-10 ml-5">
                <div className="absolute -right-8 top-0 z-50 flex flex-col h-full items-center justify-center">
                  <MedicalCare />
                </div>
                <div className="w-[600px] h-full rounded-[73px] overflow-hidden z-10">
                  <img
                    src={Image1}
                    alt="hospitals"
                    className="w-full h-full object-cover bg-[#FCF6FF]"
                  />
                </div>
              </div>
              <div className="z-30 -top-50 relative -left-5">
                <PersonalizedCare />
              </div>
            </div>
            <div className="w-[500px] h-[700px] flex flex-col justify-start gap-5">
              <div className="h-[172px] flex flex-col gap-4 mt-20">
                <h2 className="text-gray-400 text-md">___________________</h2>
                <h2 className="text-[20px] font-medium text-gray-800 mt-5 tracking-widest">
                  {ABOUTUS.ABOUT_HEADING}
                </h2>
                <h3 className="text-[35px] font-bold mt-1 font-poppins text-[#8E44AD]">
                  {ABOUTUS.ABOUT_HOSPITAL_NAME}
                </h3>
              </div>
              <div className="h-[300px] flex flex-col gap-10">
                <p className="text-[15px] font-Poppins text-gray-700 tracking-wide">
                  {ABOUTUS.ABOUT_HOSPITAL_DESCRIBES}
                </p>
                <ul className="text-[15px] text-gray-700 grid w-[300px] gap-5 ml-5">
                  <li className="flex items-center gap-2">
                    <img src={arrowIcon} alt="arrowIcon" />
                    {ABOUTUS.ABOUT_KEYS_POINT1}
                  </li>
                  <li className="flex items-center gap-2">
                    <img src={arrowIcon} alt="arrowIcon" />
                    {ABOUTUS.ABOUT_KEYS_POINT2}
                  </li>
                  <li className="flex items-center gap-2">
                    <img src={arrowIcon} alt="arrowIcon" />
                    {ABOUTUS.ABOUT_KEYS_POINT3}
                  </li>
                  <li className="flex items-center gap-2">
                    <img src={arrowIcon} alt="arrowIcon" />
                    {ABOUTUS.ABOUT_KEYS_POINT4}
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </motion.section>
      </Element>
    </>
  );
}

export default About;
