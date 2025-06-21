import React from "react";
import Doc from "@src/assets/svg/Doc.svg";
import CalenderIcon from "@src/assets/png/bi_calendar-check.png";
import ChatIcon from "@src/assets/png/chat_icon.png";
import PhnIcon from "@src/assets/png/phn_icon.png";
import SmileIcon from "@src/assets/png/cil_smile.png";
import ListenerIcon from "@src/assets/png/listener.png";
import LocationIcon from "@src/assets/png/location.png";
import { BOOKING_SUMMARY_CONSTANTS } from "@src/features/BookingSummaryFeatures/constants/constants";

const BookingSummaryDetails = () => {
  return (
    <div>
      <div className="w-full mx-auto h-[121px]   gap-[10px] ">
        <div className="w-full h-[75px] ">
          <h2 className=" font-[poppins] font-[600] text-[50px] leading-[100%] tracking-[0%] text-center">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_TITLE}
          </h2>
        </div>
        <div className="w-full h-[36px]">
          <p className="text-[rgba(133,133,133,1)] font-[poppins] font-[400] text-[20px] leading-[100%] tracking-[0%] text-center w-full h-[36px] ">
            {BOOKING_SUMMARY_CONSTANTS.HEADING_DETAILS}
          </p>
        </div>
      </div>
      <div className=" max-w-7xl  h-[1125px]  top-[467px] mx-auto">
        <div className="flex w-full h-[1125px] gap-5">
          <div className="bg-[rgba(253,247,255,1)] shadow-lg flex flex-col w-[30%] h-[1058px] gap-10 rounded-[5.25px] ">
            <div className="mx-auto w-[70%] h-[356.83px] rounded bg-[rgba(253,247,255,1)]">
              <img src={Doc} alt="doc-Img"></img>
              <div className="flex justify-center items-center ">
                <span className="inline-block bg-[rgba(142,68,173,1)] text-white text-center w-[71px] h-[29px] mt-[37px]">
                  ★ 5.0
                </span>
              </div>
            </div>

            <div className=" mx-auto flex flex-row w-[70%] h-[100.76px] gap-4 ">
              <div className=" bg-[rgba(242,232,247,1)]  h-[100.76px] rounded-[5.25px] p-4 gap-[10px]">
                <img src={CalenderIcon}></img>
              </div>
              <div className=" bg-[rgba(242,232,247,1)] w-[109.15px] h-[100.76px] rounded-[5.25px] pt-[31px] pr-[36px] pb-[31px] pl-[36px] gap-[10px]">
                <img src={PhnIcon}></img>
              </div>
              <div className=" bg-[rgba(242,232,247,1)] w-[109.15px] h-[100.76px] rounded-[5.25px] pt-[31px] pr-[36px] pb-[31px] pl-[36px] gap-[10px]">
                <img src={ChatIcon}></img>
              </div>
            </div>

            <div className=" mx-auto w-[70%] h-[108px]">
              <h2 className="text-[rgba(0,0,0,1)] font-[poppins] font-[600] text-[41.98px] leading-[100%] tracking-[0%] text-center">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PRICE}
              </h2>
              <p className="text-[rgba(151,151,151,1)] mt-[26px] font-[600] text-[25.19px] leading-[100%] tracking-[0%] text-center">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.STATUS}
              </p>
            </div>

            <div className=" mx-auto w-[70%] h-[62px] rounded-[5.25px] gap-[25px]">
              <button className="bg-[#8E44AD] w-full h-full font-[Source_Sans_Pro] text-[25.19px] leading-[100%] tracking-[0%] text-white">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.APPOINMENT}
              </button>
            </div>

            <div className="mx-auto w-[70%] h-[143px]">
              <div className=" flex justify-between w-auto h-[45px] ">
                <div className="flex gap-3 w-auto h-10 rounded-[5.25px] border-[1.05px] border-[#8E44AD7A] p-2">
                  <img src={SmileIcon} className="w-5 h-6"></img>
                  <span className="text-sm text-[#8E44AD]">
                    {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.FREINDLY}
                  </span>
                </div>
                <div className="flex gap-3 w-auto h-10 rounded-[5.25px] border-[1.05px] border-[#8E44AD7A] p-2">
                  <img src={ListenerIcon} className="w-5 h-6"></img>
                  <span className=" text-sm text-[#8E44AD]">
                    {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.GOOD_LISTNER}
                  </span>
                </div>
              </div>
              <div className=" flex justify-center  mt-[35px]">
                <div className="flex w-auto h-10 rounded-[5.25px] border-[1.05px] border-[#8E44AD7A] p-2 ">
                  <img src={SmileIcon} className="w-5 h-6"></img>
                  <span className=" text-sm text-[#8E44AD]">
                    {BOOKING_SUMMARY_CONSTANTS.DOCTOR_CARD.PATIENT}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-[70%] h-[1074px] flex flex-col gap-10">
            <div className="w-full h-[147px] gap-[10px]">
              <h2 className="font-[Source_Sans_Pro] text-[60px] leading-[100%] tracking-[0%] text-[#000000] pt-4 pb-4">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.DOCOTOR_NAME}
              </h2>
              <p className="font-[Source_Sans_Pro] font-semibold text-[25px] leading-[100%] tracking-[0%] text-[#979797] w-[864.36px] h-[46px]">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.DETAILS}
              </p>
            </div>

            <div className="w-[864px] h-[177px]">
              <div className="flex">
                <img className="p-1 " src={LocationIcon} />
                <p className="font-[Source_Sans_Pro] font-semibold leading-[100%] tracking-[0%] text-[36px] text-[#000000]">
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_NAME}
                </p>
              </div>

              <div className="w-[560px] h-[102px] mt-4">
                <p className="font-[Source_Sans_Pro] text-[27px] leading-[137%] tracking-[0%] text-[#979797]">
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.HOSPITAL_DETAILS}
                </p>
              </div>
            </div>

            <div className="h-[141px]">
              <h2 className="font-[Source_Sans_Pro] font-semibold text-[35px]  text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.SPECIALIST}
              </h2>
              <div className="flex justify-between gap-2">
                {["Oral Radiology", "Implantology", "Cosmetic Dentistry"].map(
                  (item) => (
                    <div
                      key={item}
                      className="w-[267.01px] h-[68.17px] mt-3 bg-[#FDF7FF] border-[1.14px] border-[#8E44AD] rounded-[5.68px] text-center"
                    >
                      <p className="font-[Source_Sans_Pro] font-semibold text-[27px]  text-[#8E44AD] mt-3 rounded-[5.68px]">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div>
              <h2 className="font-[Source_Sans_Pro] font-semibold text-[35px]  text-black">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.ISSUES}
              </h2>
              <div className="flex justify-between gap-2">
                {["Oral Radiology", "Implantology", "Cosmetic Dentistry"].map(
                  (item) => (
                    <div
                      key={item}
                      className="w-[267.01px] h-[68.17px] mt-3 bg-[#FDF7FF] border-[1.14px] border-[#8E44AD] rounded-[5.68px] text-center"
                    >
                      <p className="font-[Source_Sans_Pro] font-semibold text-[27px]  text-[#8E44AD] mt-3 rounded-[5.68px]">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
            <div>
              <h2 className="font-[Source_Sans_Pro] font-semibold text-[35px]">
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.Qualification}
              </h2>
              <p className=" font-[Source_Sans_Pro] font-semibold leading-[100%] tracking-[0%] text-[20px] text-[#979797] mt-2">
                <span className=" font-[Source_Sans_Pro] font-semibold leading-[100%] tracking-[0%] text-black">
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
                </span>{" "}
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES_DETAILS}
              </p>
            </div>
            <div>
              <h2 className="font-[Source_Sans_Pro] font-semibold text-[35px]">
                Experience
              </h2>
              <p className="font-[Source_Sans_Pro] font-semibold text-[20px] text-[#979797] mt-2">
                <span className="font-[Source_Sans_Pro] font-semibold text-black">
                  {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES}:
                </span>{" "}
                {BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.LICENCES_DETAILS}
                <span className="font-[Source_Sans_Pro] font-semibold text-[#8E44AD] ">
                  {" "}
                  ({BOOKING_SUMMARY_CONSTANTS.DOCTOR_DETAILS.EXP})
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryDetails;
