import React from "react";
import Doc from "@src/assets/svg/Doc.svg";
import CalenderIcon from "@src/assets/svg/calender.svg";
import ChatIcon from "@src/assets/svg/chat.svg";
import PhnIcon from "@src/assets/svg/phn.svg";
import SmileIcon from "@src/assets/png/cil_smile.png";
import ListenerIcon from "@src/assets/png/listener.png";
import LocationIcon from "@src/assets/png/location.png";
import { BOOKING_SUMMARY_CONSTANTS } from "@src/features/BookingSummaryFeatures/constants/constants";

const BookingSummaryDetails = () => {
  return (
    <div className="overflow-hidden">
      <div className="w-full px-4">
        <div className="w-full">
          <h2 className="font-poppins font-semibold text-3xl sm:text-4xl md:text-5xl text-center leading-tight">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_TITLE}
          </h2>
        </div>
        <div className="w-full mt-2">
          <p className="text-[rgba(133,133,133,1)] font-poppins font-normal text-base sm:text-lg md:text-xl text-center">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_DETAILS}
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row max-w-[1440px] w-[90vw] my-10 gap-20 justify-between items-start mx-auto">
        <div className="bg-light-light-purple shadow-lg flex flex-col w-full md:flex-1 gap-12 rounded-md">
          <div className="mx-auto mt-10 w-[70%] flex flex-col justify-center">
            <img className="" src={Doc} alt="doc-Img" />
            <div className="flex justify-center items-center">
              <span className="inline-block bg-secondary-purple text-white text-center w-[71px] h-[29px] mt-6">
                ★ 5.0
              </span>
            </div>
          </div>

          <div className="mx-auto flex w-[70%] justify-between gap-4">
            {[CalenderIcon, PhnIcon, ChatIcon].map((icon, i) => (
              <div
                key={i}
                className="bg-light-dark-purple flex justify-center items-center w-30 h-20 rounded-md"
              >
                <img src={icon} className="h-6" alt="icon" />
              </div>
            ))}
          </div>

          <div className="mx-auto w-[70%] text-center">
            <h2 className="text-black font-semibold text-[48px]">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PRICE}
            </h2>
            <p className="text-light-gray mt-4 text-lg">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.STATUS}
            </p>
          </div>

          <div className="mx-auto w-[70%]">
            <button className="bg-secondary-purple w-full h-12 text-white text-lg font-semibold rounded-md">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.APPOINMENT}
            </button>
          </div>

          <div className="mx-auto w-[70%] mb-10">
            <div className="flex justify-between gap-3">
              {[
                {
                  icon: SmileIcon,
                  text: BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.FREINDLY,
                },
                {
                  icon: ListenerIcon,
                  text: BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.GOOD_LISTNER,
                },
              ].map(({ icon, text }, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center gap-6 px-4 py-2 border border-purple rounded-md 
             w-full sm:w-auto max-w-[180px] text-center"
                >
                  <img src={icon} className="w-5 h-6" alt="tag" />
                  <span className="text-sm text-secondary-purple">{text}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-6">
              <div className="flex items-center gap-2 px-4 py-2 border border-purple rounded-md">
                <img src={SmileIcon} className="w-5 h-6" alt="tag" />
                <span className="text-sm text-secondary-purple">
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PATIENT}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:flex-1 flex flex-col gap-10">
          <div className="w-full">
            <h2 className="font-Source_Sans_Pro font-semibold text-3xl sm:text-4xl md:text-5xl text-black pt-4 pb-4">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.DOCOTOR_NAME}
            </h2>
            <p className="font-Source_Sans_Pro font-semibold text-base sm:text-lg md:text-xl text-light-gray">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.DETAILS}
            </p>
          </div>

          <div className="w-full">
            <div className="flex items-center gap-4">
              <img className="w-16 h-18" src={LocationIcon} alt="location" />
              <p className="font-Source_Sans_Pro font-semibold text-xl md:text-3xl text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_NAME}
              </p>
            </div>
            <div className="mt-4">
              <p className="font-Source_Sans_Pro text-base sm:text-lg md:text-[20px] leading-[137%] text-[#979797]">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_DETAILS}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-Source_Sans_Pro font-semibold text-2xl md:text-[35px] text-black">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.SPECIALIST}
            </h2>
            <div className="flex  gap-4 mt-3">
              {["Oral Radiology", "Implantology", "Cosmetic Dentistry"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-light-light-purple border border-secondary-purple rounded-md px-3 py-4 text-center"
                  >
                    <p className="font-Source_Sans_Pro font-semibold text-base md:text-xl text-secondary-purple">
                      {item}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          <div>
            <h2 className="font-Source_Sans_Pro font-semibold text-2xl md:text-[35px] text-black">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.ISSUES}
            </h2>
            <div className="flex  gap-4 mt-3">
              {["Oral Radiology", "Implantology", "Cosmetic Dentistry"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-light-light-purple border border-secondary-purple rounded-md px-3 py-4 text-center"
                  >
                    <p className="font-Source_Sans_Pro font-semibold text-base md:text-xl text-secondary-purple">
                      {item}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          <div>
            <h2 className="font-Source_Sans_Pro font-semibold text-2xl md:text-[35px] text-black">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.Qualification}
            </h2>
            <p className="text-sm md:text-base text-light-gray mt-2">
              <span className="font-semibold text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
              </span>{" "}
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES_DETAILS}
            </p>
          </div>

          <div>
            <h2 className="font-Source_Sans_Pro font-semibold text-2xl md:text-[35px] text-black">
              Experience
            </h2>
            <p className="text-sm md:text-base text-light-gray font-semibold mt-2">
              <span className="font-semibold text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
              </span>{" "}
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES_DETAILS}
              <span className="text-secondary-purple font-semibold">
                {" "}
                ({BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.EXP})
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryDetails;
