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
    <>
      <div id="about" className="section-offset">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="max-w-[1440px] mx-auto  flex flex-col items-center"
        >
          <div className="max-w-[1440px]  w-[85vw]  h-[760px] mb-2  flex relative gap-10 ">
            <div className="relative w-[900px]  h-[700px] flex flex-col gap-4 z-10  ">
              <div className="flex justify-between items-center w-full  z-50">
                <div>
                  <CompassionateApproach />
                </div>
                <div className="mr-20   mt-3">
                  <Button />
                </div>
              </div>
              <div className="relative w-[700px] h-[600px] z-0 -top-6 -right-5 ml-5">
                <div className="absolute -right-5 mt-3  top-0 z-50 flex flex-col h-full items-center justify-center">
                  <MedicalCare />
                </div>
                <div className="w-[600px] h-full rounded-[73px] overflow-hidden z-10">
                  <img
                    src={Image1}
                    alt="hospitals"
                    className="w-full h-full object-cover bg-[#F2E8F7]"
                  />
                </div>
              </div>
              <div className="z-30 -top-50 relative ">
                <PersonalizedCare />
              </div>
            </div>
            <div className="w-[500px] h-[700px] flex flex-col justify-start gap-5">
              <div className=" flex flex-col gap-4  mt-20">
                <div className="w-25 h-[1px] border border-[#878787]"></div>
                <h2 className="text-[20px] font-medium text-gray-800 mt-5 tracking-widest">
                  {ABOUTUS.ABOUT_HEADING}
                </h2>
                <h3 className="text-[25px] font-bold mt-1 font-poppins text-[var(--color-secondary-purple)]">
                  {ABOUTUS.ABOUT_HOSPITAL_NAME}
                </h3>
              </div>
              <div className="h-[300px] flex flex-col gap-10">
                <p className="text-[14px] font-Poppins text-[#403E3E]  tracking-wide">
                  {ABOUTUS.ABOUT_HOSPITAL_DESCRIBES}
                </p>
                <ul className="text-[14px] text-[#525252] grid w-[300px] gap-5 ml-5">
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
          </div>
        </motion.section>
      </div>
    </>
  );
}

export default About;
