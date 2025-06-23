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
      <div className="text-center px-4">
        <h2 className="font-poppins font-semibold text-3xl sm:text-4xl">
          {BOOKING_SUMMARY_CONSTANTS.HEADING_TITLE}
        </h2>
        <p className="text-gray-500 font-poppins text-base sm:text-lg mt-2">
          {BOOKING_SUMMARY_CONSTANTS.HEADING_DETAILS}
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start max-w-[1440px] mx-auto w-[90%] mt-10 gap-14">
        <div className="bg-light-light-purple shadow-[0_0_20px_rgba(142,68,173,0.48)] rounded-md w-full md:w-[40%] flex justify-center ">
          <div className="flex flex-col gap-10 w-[60%] h-auto my-10">
            <div className="flex flex-col  items-center gap-4">
              <img
                src={Doc}
                alt="Doctor"
                className="rounded-full w-[180px] h-[180px] object-cover"
              />
              <span className="bg-secondary-purple text-white text-sm px-4 py-1 mt-4 rounded">
                ★ 5.0
              </span>
            </div>

            <div className="flex justify-around ">
              {[CalenderIcon, PhnIcon, ChatIcon].map((icon, i) => (
                <div
                  key={i}
                  className="bg-light-dark-purple flex justify-center items-center rounded-md w-22 h-15"
                >
                  <img src={icon} alt="icon" className="w-6 h-6" />
                </div>
              ))}
            </div>

            <div>
              <h2 className="sm:text-[28px] md:text-[32px] lg:text-[33px] font-medium text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PRICE}
              </h2>
              <p className="text-light-gray font-semibold mt-2 text-lg text-center">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.STATUS}
              </p>
            </div>

            <button className="bg-secondary-purple w-full h-10 text-white source-sans text-[18px] font-semibold rounded-sm">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.APPOINMENT}
            </button>

            <div className="flex flex-wrap gap-2 justify-around">
              <div className="flex items-center gap-3 source-sans border border-purple px-5 py-2 rounded-md text-sm text-secondary-purple">
                <img src={SmileIcon} alt="tag" className="w-5 h-5" />
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.FREINDLY}
              </div>

              <div className="flex items-center gap-3 source-sans border border-purple px-5 py-2 rounded-md text-sm text-secondary-purple">
                <img src={ListenerIcon} alt="tag" className="w-5 h-5" />
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.GOOD_LISTNER}
              </div>

              <div className="flex items-center gap-2 source-sans border border-purple px-3 py-2 rounded-md text-sm text-secondary-purple">
                <img src={SmileIcon} alt="tag" className="w-5 h-5" />
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PATIENT}
              </div>
            </div>
          </div>
        </div>

        <div className="w-[60%] h-auto flex flex-col gap-6">
          <div>
            <h2 className="source-sans font-semibold text-[54px] text-black mt-1">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.DOCOTOR_NAME}
            </h2>
            <p className="text-medium-gray text-[30px] source-sans font-semibold">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.DETAILS}
            </p>
          </div>

          <div className="flex gap-1 items-start">
            <img src={LocationIcon} className="w-6 h-6 mt-1" alt="location" />
            <div>
              <p className="text-black text-[28px] source-sans font-semibold">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_NAME}
              </p>
              <div className="w-[60%] h-auto">
                <p className="text-medium-gray text-base sm:text-lg mt-1">
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_DETAILS}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl text-black font-semibold">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.SPECIALIST}
            </h3>
            <div className="flex flex-wrap gap-10 mt-3">
              {["Oral Radiology", "Implantology", "Cosmetic Dentistry"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-light-light-purple border border-secondary-purple px-10 py-2 rounded-md"
                  >
                    <p className="text-secondary-purple source-sans font-semibold text-sm sm:text-base">
                      {item}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="text-2xl text-black font-semibold">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.ISSUES}
            </h3>
            <div className="flex flex-wrap gap-10 mt-3">
              {["Oral Radiology", "Implantology", "Cosmetic Dentistry"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-light-light-purple border border-secondary-purple px-10 py-2 rounded-md"
                  >
                    <p className="text-secondary-purple source-sans font-semibold text-sm sm:text-base">
                      {item}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="text-2xl text-black source-sans font-semibold">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.Qualification}
            </h3>
            <p className="text-sm sm:text-base text-medium-gray source-sans font-semibold mt-1">
              <span className="source-sans font-semibold text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
              </span>{" "}
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES_DETAILS}
            </p>
          </div>

          <div>
            <h3 className="text-2xl text-black source-sans font-semibold">
              Experience
            </h3>
            <p className="text-sm sm:text-base text-medium-gray mt-1 font-semibold source-sans">
              <span className=" source-sans font-semibold text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
              </span>{" "}
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES_DETAILS}
              <span className="text-secondary-purple font-semibold source-sans">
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
