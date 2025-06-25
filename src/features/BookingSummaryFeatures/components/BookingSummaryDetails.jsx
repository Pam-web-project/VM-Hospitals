import React from "react";
import Doc from "@src/assets/svg/Doc.svg";
import CalenderIcon from "@src/assets/svg/calender.svg";
import ChatIcon from "@src/assets/svg/chat.svg";
import PhnIcon from "@src/assets/svg/phn.svg";
import SmileIcon from "@src/assets/png/cil_smile.png";
import ListenerIcon from "@src/assets/png/listener.png";
import LocationIcon from "@src/assets/png/location.png";
import { BOOKING_SUMMARY_CONSTANTS } from "@src/features/BookingSummaryFeatures/constants/constants";
import { useParams } from "react-router-dom";
import { useDoctorList } from "@src/context/DoctorListContext";

const BookingSummaryDetails = () => {
  const { id } = useParams();
  console.log(id);
  const { doctors } = useDoctorList();
  console.log(doctors);
  const selectedDoctor = doctors.find((doc) => doc.id.toString() === id);
  console.log(selectedDoctor);
  //const subtitle = selectedDoctor.sub_title.split(" ").slice(2).join(" ");
  const subtitle =
    "of " + selectedDoctor.sub_title.split(" ").slice(2).join(" ");
  console.log(subtitle);

  return (
    <div>
      <div className="flex justify-center items-center min-h-[30vh] px-6 sm:px-6 md:px-10 lg:px-20 xl:px-24">
        <div className="text-center max-w-[1440px] mx-auto w-full">
          <h2 className="font-poppins font-semibold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px]">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_TITLE}
          </h2>
          <p className="text-gray-500 font-poppins text-sm sm:text-base md:text-lg mt-2">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_DETAILS}
          </p>
        </div>
      </div>

      <div className=" flex flex-col sm:flex-row gap-10 md:flex-row justify-between items-start  w-[100%] ml-10 mt-10 md:mt-16 md:gap-16 md:px-8 md:mx-12 px-4 sm:px-6 ">
        <div className="bg-light-light-purple shadow-[0_0_10px_rgba(142,68,173,0.45)] rounded-md w-[70%] sm:w-[55%] md:w-[60%]  lg:w-[60%] xl:w-[56%] flex justify-center p-3 sm:p-4 lg:p-4 xl:p-8 source-sans h-auto lg:h-auto xl:h-auto">
          <div className="flex flex-col gap-8 h-auto w-[70%] lg:gap-6 sm:gap-10 xl:gap-8  sm:w-[70%] md:w-[90%] md:gap-8 md:p-6 md:h-auto lg:w-[75%]">
            <div className="flex flex-col items-center gap-3 md:gap-7 xl:gap-6 sm:gap-4">
              <img
                src={selectedDoctor.image || Doc}
                alt="Doctor"
                className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] md:w-[130px] md:h-[130px] lg:w-[185px] lg:h-[185px] xl:w-[215px] xl:h-[215px] object-top object-cover rounded-full"
              />
              <span className="bg-secondary-purple text-white text-xs sm:text-sm md:text-sm px-3 py-1 rounded-sm">
                ★ {selectedDoctor.rating.toFixed(1)}
              </span>
            </div>

            <div className="flex gap-7 xl:gap-8 lg:gap-6 md:gap-3 sm:gap-3">
              {[CalenderIcon, PhnIcon, ChatIcon].map((icon, i) => (
                <div
                  key={i}
                  className="bg-light-dark-purple flex justify-center items-center rounded-md w-12 h-12 sm:w-12 sm:h-10 xl:w-20 xl:h-18 md:w-16 md:h-11"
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
              <h2 className="font-poppins font-semibold text-[18px] sm:text-[17px] md:text-[20px] lg:text-[22px] xl:text-[31px] text-black ">
                {selectedDoctor.bookingPrice}
              </h2>
              <p className="text-medium-gray font-semibold mt-2 text-sm sm:text-[12px] md:text-[12px] lg:text-[16px] xl:text-[20px] font-poppins">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.STATUS}
              </p>
            </div>

            <button className="bg-secondary-purple hover:shadow-[0_4px_12px_#6C4AB6] w-full h-9 sm:h-10 text-white text-sm sm:text-[14px] md:text-[13px] lg:text-[17px] font-medium rounded-sm transition duration-300 transform hover:scale-105 cursor-pointer">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.APPOINMENT}
            </button>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-4  md:w-full">
              <div className="flex justify-center gap-1 sm:gap-1 md:gap-3 md:w-full lg:gap-5 xl:gap-8">
                <div
                  className="flex items-center gap-1 sm:gap-1 md:gap-1 border border-purple px-4 py-2 rounded-md 
               text-[6px] sm:text-[9px] text-secondary-purple font-semibold 
               min-w-[30px]  sm:w-[60px] md:w-[70px] md:text-[10px]
               lg:w-[83px] lg:gap-1.5 lg:text-[12px]
               xl:w-[120px] xl:py-3 xl:text-[15px] xl:gap-3  justify-center"
                >
                  <img
                    src={SmileIcon}
                    alt="Friendly"
                    className="w-3 h-3 sm:w-3 sm:h-3 md:w-3 md:h-3 lg:w-5 lg:h-4 xl:w-5 xl:h-5"
                  />
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.FRIENDLY}
                </div>

                <div
                  className="flex items-center gap-1 sm:gap-1 md:gap-1 border border-purple px-4 py-2 rounded-md 
                    text-[6px] sm:text-[9px] text-secondary-purple font-semibold 
                    min-w-[40px] 
                    sm:w-[80px] md:w-[90px] md:text-[10px]
                    lg:w-[105px] lg:gap-1.5 lg:text-[12px]
                    xl:w-[160px] xl:py-3 xl:text-[15px] xl:gap-3 justify-center whitespace-nowrap"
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
                  className="flex items-center gap-1 md:gap-1 border border-purple 
                 px-4 py-2 rounded-md 
                 text-[6px] sm:text-[9px] 
                 sm:w-[80px] 
                 min-w-[50px] 
                 md:text-[10px]
                 text-secondary-purple font-semibold 
                  justify-center
                 lg:w-[90px] lg:gap-1.5 lg:text-[12px]
                 xl:w-[120px] xl:py-3 xl:text-[15px] xl:gap-3"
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

        <div className="w-[70%] md:w-[85%] md:mt-1 lg:[80%] lg:mt-4 h-auto flex flex-col gap-4 source-sans px-1 md:gap-4 lg:gap-3 xl:gap-8">
          <div>
            <h2 className="font-semibold text-[24px] sm:text-[26px] md:text-[28px] lg:text-[36px] xl:text-[50px] text-black">
              {selectedDoctor.name}
            </h2>
            <p className="text-medium-gray text-base sm:text-[14px] md:text-[18px] lg:text-[20px] xl:text-[26px] font-semibold">
              {selectedDoctor.sub_title}
            </p>
          </div>

          <div>
            <div className="flex justify-start gap-1">
              <img
                src={LocationIcon}
                className=" sm:w-5 sm:mt-1 md:w-6 sm:h-5 md:h-6 lg:w-8 lg:h-7 lg:mt-1 xl:w-10 xl:h-9 xl:mt-1"
                alt="location"
              />
              <span className="text-black text-lg sm:text-[16px] md:text-[18px] lg:text-[24px] xl:text-[30px] font-semibold">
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
            <h3 className="text-lg sm:text-[17px] md:text-[18px] lg:text-[25px] xl:text-3xl text-black font-semibold md:pb-1">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.SPECIALIST}
            </h3>

            <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-2 md:mt-2 lg:gap-5 xl:gap-6 2xl:gap-6 mt-4">
              {selectedDoctor.specialities?.map((item) => (
                <div
                  key={item}
                  className="bg-light-light-purple border border-secondary-purple px-4 sm:px-2.5 md:px-4 md:py-2.5 lg:px-5 lg:py-2.5  py-2 xl:px-10 xl:py-2.5 rounded-md"
                >
                  <p className="text-secondary-purple font-semibold text-sm sm:text-[10px] md:text-[12px] lg:text-[16px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-[17px] md:text-[18px] lg:text-[25px] xl:text-3xl text-black font-semibold md:pb-1">
              {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.ISSUES}
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-2 md:mt-2 lg:gap-5 xl:gap-6 2xl:gap-6 mt-4">
              {selectedDoctor.issues?.map((item) => (
                <div
                  key={item}
                  className="bg-light-light-purple border border-secondary-purple px-4 sm:px-2.5 md:px-4 md:py-2.5 lg:px-5 lg:py-2.5 py-2 xl:px-10 xl:py-2.5 rounded-md"
                >
                  <p className="text-secondary-purple font-semibold text-sm sm:text-[10px] md:text-[12px] lg:text-[16px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-[17px] md:text-[18px] lg:text-[25px] xl:text-3xl text-black font-semibold pb-2">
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
            <h3 className="text-lg sm:text-[17px] md:text-[18px]  lg:text-[25px] xl:text-3xl text-black font-semibold pb-2">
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
