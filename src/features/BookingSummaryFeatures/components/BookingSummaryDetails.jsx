import React, { useEffect } from "react";
import "@src/features/BookingSummaryFeatures/styles/styles.css";
import Doc from "@src/assets/svg/Doc.svg";
import CalenderIcon from "@src/assets/svg/calender.svg";
import ChatIcon from "@src/assets/svg/chat.svg";
import PhnIcon from "@src/assets/svg/phn.svg";
import SmileIcon from "@src/assets/pngs/cil_smile.png";
import ListenerIcon from "@src/assets/pngs/listener.png";
import LocationIcon from "@src/assets/pngs/location.png";
import { BOOKING_SUMMARY_CONSTANTS } from "@src/features/BookingSummaryFeatures/constants/constants";
import { useParams } from "react-router-dom";
import { useDoctorList } from "@src/context/DoctorListContext";

const BookingSummaryDetails = () => {
  const { id } = useParams();
  const { doctors } = useDoctorList();
  const selectedDoctor = doctors.find((doc) => doc.id.toString() === id);
  const subtitle =
    "of " + selectedDoctor.sub_title.split(" ").slice(2).join(" ");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <div>
      <div className="flex justify-center items-center min-h-[30vh] px-6 sm:px-6 md:px-10 lg:px-20 xl:px-24 ">
        <div className="text-center max-w-[1440px] mx-auto w-full">
          <h2 className="font-poppins font-semibold text-[22px] sm:text-3xl md:text-[34px] lg:text-[34px] xl:text-[37px]">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_TITLE}
          </h2>
          <p className="text-medium-gray font-poppins text-sm sm:text-base md:text-lg mt-2">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_DETAILS}
          </p>
        </div>
      </div>

      <div className=" flex flex-col sm:flex-row gap-10 md:flex-row justify-center w-[100%]  md:gap-12 lg:gap-16 xl:gap-18 px-4 sm:px-6  max-[640px]:items-center ">
        <div className="bg-light-light-purple shadow-[0_0_10px_rgba(142,68,173,0.45)] rounded-md w-[70%] sm:w-[45%] md:w-[40%]  lg:w-[35%] xl:w-[35%] flex justify-center p-3 sm:p-4 lg:p-4 xl:p-8 source-sans h-auto lg:h-auto xl:h-auto">
          <div className="flex flex-col gap-7 h-auto w-[60%] sm:my-4 sm:w-[70%] md:w-[75%]  md:h-auto lg:w-[70%]">
            <div className="flex flex-col items-center gap-3 md:gap-7 xl:gap-6 sm:gap-5">
              <img
                src={selectedDoctor.image || Doc}
                alt="Doctor"
                className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] md:w-[130px] md:h-[130px] lg:w-[185px] lg:h-[185px] xl:w-[215px] xl:h-[215px] object-top object-cover rounded-full"
              />
              <span className="bg-secondary-purple text-white text-xs sm:text-sm md:text-sm px-3 py-1 rounded-sm">
                ★ {selectedDoctor.rating.toFixed(1)}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              {[CalenderIcon, PhnIcon, ChatIcon].map((icon, i) => (
                <div
                  key={i}
                  className="bg-error-purple flex justify-center items-center rounded-md w-12 h-12 sm:w-12 sm:h-10 xl:w-20 xl:h-16 md:w-16 md:h-11 hover:shadow-[0_2px_8px_#6C4AB6] transition duration-600 transform hover:scale-103 cursor-pointer"
                >
                  <img
                    src={icon}
                    alt="icon"
                    className="w-5 h-5 sm:w-5 sm:h-5 md:w-4 md:h-4  xl:w-7 xl:h-9"
                  />
                </div>
              ))}
            </div>
            <div className="text-center">
              <h2 className="font-poppins font-semibold text-sm sm:text-[17px] md:text-[20px] lg:text-2xl xl:text-[30px] text-black ">
                {selectedDoctor.bookingPrice}
              </h2>
              <p className="text-medium-gray font-semibold mt-2 text-sm sm:text-[12px] md:text-[12px] lg:text-[16px] xl:text-[20px] font-poppins">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.STATUS}
              </p>
            </div>

            <button className="bg-secondary-purple hover:shadow-[0_0px_6px_#6C4AB6] w-full h-9 sm:h-10  text-white text-xs sm:text-[14px] md:text-[13px] lg:text-[17px] xl:text-[18px] font-medium rounded-sm transition duration-500 transform hover:scale-103 cursor-pointer">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.APPOINMENT}
            </button>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-5 lg:gap-5">
              <div className="flex justify-between gap-1 sm:gap-3 md:gap-3 lg:gap-4 xl:gap-5">
                <div
                  className="friendly flex items-center gap-1 sm:gap-1 md:gap-1 border border-purple px-4 py-2 rounded
               text-[9px] sm:text-[9px] text-secondary-purple font-semibold 
               min-w-[30px]  sm:w-[37%] sm:px-2 md:w-[40%] md:text-sm
               lg:w-[40%] lg:gap-1.5 lg:text-sm
               xl:w-[43%]  xl:text-base xl:gap-2  justify-center"
                >
                  <img
                    src={SmileIcon}
                    alt="Friendly"
                    className="w-3 h-3 sm:w-3 sm:h-3 md:w-3 md:h-3 lg:w-5 lg:h-4 xl:w-5 xl:h-5"
                  />
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.FRIENDLY}
                </div>

                <div
                  className="listener flex items-center gap-1 sm:gap-1 md:gap-1 border border-purple px-4 py-2 rounded
                    text-[9px] sm:text-[9px] text-secondary-purple font-semibold 
                    min-w-[40px] 
                    sm:w-[53%] md:w-[60%] md:text-sm
                    lg:w-[60%] lg:gap-1.5 lg:text-sm
                    xl:w-[57%] xl:py-3 xl:text-base xl:gap-3 justify-center whitespace-nowrap"
                >
                  <img
                    src={ListenerIcon}
                    alt="Good Listener"
                    className="w-3 h-3 sm:w-3 sm:h-3 md:w-3 md:h-3 lg:w-5 lg:h-4 xl:w-5 xl:h-5"
                  />
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.GOOD_LISTENER}
                </div>
              </div>

              <div className="flex justify-center">
                <div
                  className="patient flex items-center gap-1 md:gap-1 border border-purple 
                 px-4 py-2 rounded
                 text-[9px] sm:text-[9px] 
                 sm:w-[80px] 
                 min-w-[50px] 
                 md:text-sm
                 text-secondary-purple font-semibold 
                  justify-center
                 lg:w-[90px] lg:gap-1.5 lg:text-sm
                 xl:w-[120px] xl:py-3 xl:text-base xl:gap-3"
                >
                  <img
                    src={SmileIcon}
                    alt="Patient"
                    className="w-3 h-3 sm:w-3 sm:h-3 md:w-3 md:h-3 lg:w-5 lg:h-4 xl:w-5 xl:h-5"
                  />
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PATIENT}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[70%] sm:w-[42%] md:w-[45%] xl:w-[50%] h-auto flex flex-col gap-4 source-sans md:gap-4 lg:gap-5 xl:gap-8">
          <div>
            <h2 className="font-semibold text-[24px] sm:text-[26px] md:text-[28px] lg:text-[36px] xl:text-[40px] text-black">
              {selectedDoctor.name}
            </h2>
            <p className="text-medium-gray text-base sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-semibold">
              {selectedDoctor.sub_title}
            </p>
          </div>

          <div>
            <div className="flex justify-start gap-1">
              <img
                src={LocationIcon}
                className=" w-5 h-5 mt-2 sm:w-5 sm:mt-1 md:w-6 sm:h-5 md:h-6 lg:w-8 lg:h-7 lg:mt-1 xl:w-7 xl:h-7 xl:mt-2"
                alt="location"
              />
              <span className="text-black text-lg sm:text-[16px] md:text-[18px] lg:text-[22px] xl:text-[26px] font-semibold">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_NAME}
              </span>
            </div>
            <div className="w-full sm:w-[80%] md:w-full lg:w-[70%] xl:w-[60%] h-auto">
              <p className="text-medium-gray text-sm sm:text-[13px] md:text-[16px] md:p-2 lg:text-[18px] xl:text-[21px] mt-1 p-3 leading-tight">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_DETAILS}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-base md:text-lg lg:text-2xl xl:text-[26px] text-black font-semibold md:pb-2 ">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.SPECIALIST}
            </h3>

            <div className="specialist flex gap-4 md:mt-2 sm:mt-2 lg:mt-2 xl:mt-2">
              {selectedDoctor.specialities?.map((item) => (
                <div
                  key={item}
                  className="bg-light-light-purple border border-secondary-purple px-4 py-2.5 md:px-2 lg:px-4 xl:px-10 rounded"
                >
                  <p className="text-secondary-purple font-semibold text-sm sm:text-[10px] md:text-[11px] lg:text-sm xl:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-base md:text-lg lg:text-2xl xl:text-[26px] text-black font-semibold md:pb-2">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.ISSUES}
            </h3>
            <div className="issues flex gap-4 md:mt-2 sm:mt-2 lg:mt-2 xl:mt-2">
              {selectedDoctor.issues?.map((item) => (
                <div
                  key={item}
                  className="bg-light-light-purple border border-secondary-purple px-3 py-2.5 md:px-2 lg:px-4 xl:px-10 rounded"
                >
                  <p className="text-secondary-purple font-semibold text-sm sm:text-[10px] md:text-[11px] lg:text-sm xl:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-[17px] md:text-[18px] lg:text-2xl xl:text-[26px] text-black font-semibold pb-2">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.QUALIFICATION}
            </h3>
            <p className="text-sm sm:text-sm md:text-[14px] md:mt-0 lg:text-[17px] xl:text-[20px] text-medium-gray mt-2 font-semibold">
              <span className="font-semibold text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
              </span>{" "}
              {subtitle}
            </p>
          </div>

          <div>
            <h3 className="text-lg sm:text-[17px] md:text-[18px]  lg:text-2xl xl:text-[26px] text-black font-semibold pb-2">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.EXPERIENCE}
            </h3>
            <p className="text-sm sm:text-sm md:text-[14px] md:mt-0 lg:text-[17px] xl:text-[20px] text-medium-gray mt-2 font-semibold">
              <span className="font-semibold text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
              </span>{" "}
              {subtitle}
              <span className="text-secondary-purple font-semibold">
                {" "}
                ({selectedDoctor.experience} years of Experience)
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryDetails;
