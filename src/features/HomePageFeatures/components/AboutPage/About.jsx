import Image1 from "@src/assets/png/Image1.png";
import CompassionateApproach from "@src/features/HomePageFeatures/components/AboutPage/CompassionateApproach.jsx";
import Button from "@src/features/HomePageFeatures/components/AboutPage/Button.jsx";
import MedicalCare from "@src/features/HomePageFeatures/components/AboutPage/MedicalCare.jsx";
import PersonalizedCare from "@src/features/HomePageFeatures/components/AboutPage/PersonalizedCare.jsx";
import arrowIcon from "@src/assets/svg/arrowIcon.svg";
import { ABOUTUS } from "@src/features/HomePageFeatures/constants/AboutConstant";



function About() {
  return (
    <div id="about" className="section-offset relative overflow-x-visible bg-white">
      <div className="max-w-[1440px]  mx-auto min-h-screen  flex flex-col  items-center lg:flex-row gap-10 px-4 sm:px-6 lg:px-10  ">
        <div className="w-full flex flex-col gap-5 z-10 ml-2  max-h-[620px]">
          <div className="flex flex-col   z-10 sm:flex-row lg:flex-row items-center  justify-between gap-4 sm:gap-8 ">
            <div className="w-full sm:w-auto lg:w-auto">
              <CompassionateApproach />
            </div>
    <div
      id="about"
      className="section-offset relative overflow-x-visible bg-white"
    >
      <div className="max-w-[1440px]  mx-auto min-h-screen  flex flex-col mb- items-center lg:flex-row gap-10 px-4 sm:px-6 lg:px-10  ">
        <div className="w-full flex flex-col gap-5 z-10 ml-2  h-[680px] ">
          <div className="flex flex-col  ml-4 z-10 sm:flex-row items-center justify-between gap-4 sm:gap-8 ">
            <CompassionateApproach />
            <div className="mt-2 sm:mt-0">
              <Button />
            </div>
          </div>
          <div className="relative w-full flex flex-col items-center mt-4 -top-15">
            <div className="hidden sm:flex flex-col gap-4  absolute -right-6  top-1/3  transform -translate-y-1/2 z-40">
          </div>
          <div className="relative w-full flex flex-col items-center mt-4 -top-15">
            <div className="hidden sm:flex flex-col gap-4 absolute right-0 top-1/2 transform -translate-y-1/2 z-40">
              <MedicalCare />
            </div>
            <div className="w-full sm:w-[90%] md:w-[80%] abolute z-0 rounded-[30px] overflow-hidden bg-[var(--color-pastel-purple)] mt-4 mx-auto ">
              <img
                src={Image1}
                alt="hospitals"
                className="w-full h-auto object-contain "
              />
            </div>
            <div className="relative   sm:mt-8 sm:-top-50  px-4 sm:px-6 lg:mt-10 xl:mt-12 z-10">
              <PersonalizedCare />
            </div>
          </div>
          <div className="mt-6 relative -top-50 sm:mt-8 px-4 sm:px-6">
            <PersonalizedCare />
          </div>

        </div>
        <div className="w-full flex flex-col  items-start gap-10 lg:mb-10 mt-20 mb-20 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col items-start gap-3 w-full ">
            <div className="w-20 h-px border border-[var(--color-medium-gray)]"></div>
            <h2 className="text-base sm:text-lg md:text-xl xl:text-xl lg:md font-medium text-gray-800 tracking-widest">
              {ABOUTUS.ABOUT_HEADING}
            </h2>
            <h3 className="text-lg sm:text-xl xl:text-2xl md:text-2xl lg:text-xl font-bold font-poppins text-[var(--color-secondary-purple)]">
              {ABOUTUS.ABOUT_HOSPITAL_NAME}
            </h3>
          </div>
          <div className="flex flex-col items-start gap-6 w-full">
            <p className="text-sm sm:text-base xl:text-lg lg:text-sm font-poppins text-[var(--color-dark-gray)] tracking-wide">
              {ABOUTUS.ABOUT_HOSPITAL_DESCRIBES}
            </p>
            <ul className="text-sm sm:text-base xl:text-lg lg:text-sm font-poppins text-[var(--color-medium-dark-gray)] grid gap-3 sm:gap-4 pl-4">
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
            <ul className="text-sm sm:text-base xl:text-lg lg:text-sm text-[var(--color-medium-dark-gray)] grid gap-3 sm:gap-4 pl-4">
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
    </div>
  );
}
export default About;
