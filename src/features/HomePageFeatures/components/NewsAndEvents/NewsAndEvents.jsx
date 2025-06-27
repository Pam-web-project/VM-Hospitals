import React from "react";
import { ArrowUpRight } from "lucide-react";
import newsImg from "@src/assets/png/eventImage.png";
import { NEWSANDEVENTS } from "@src/features/HomePageFeatures/Constants/constants.js";

const newsData = [
  {
    date: "22 Mar, 2022",
    title: "Cycle Rally to Emphasis Good Health & Pollution free Environment",
  },
  {
    date: "26 Jan, 2018",
    title: "PHAEOCHROMOCYTOMA – A Rare Surgery",
  },
  {
    date: "10 Mar, 2024",
    title:
      "First Transplant Surgery Successfully Performed in a Tier 3 City in Tamilnadu (Dindigul)",
  },
  {
    date: "10 Mar, 2024",
    title:
      "First Transplant Surgery Successfully Performed in a Tier 3 City in Tamilnadu (Dindigul)",
  },
];

const NewsAndEvents = () => {
  return (
    <section className=" section-offset w-full max-w-[1440px] mx-auto bg-white py-12 px-4 sm:px-8 lg:px-16 xl:px-20 font-poppins">
      <div className="bg-tertiary-purple rounded-xl overflow-hidden">
        <div className="flex flex-row items-start sm:items-center gap-4 sm:gap-6 p-6 sm:p-8 md:p-10 xl:p-12">
          <div className="flex-1">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-semibold text-black mb-2 break-words">
              {NEWSANDEVENTS.HEADING}
            </h2>
            <p className="text-light-gray text-sm sm:text-base leading-relaxed break-words">
              {NEWSANDEVENTS.SUB_HEADING}
            </p>
          </div>
          <div className="p-3 border border-secondary-purple rounded-full ml-auto">
            <ArrowUpRight className="text-secondary-purple" size={24} />
          </div>
        </div>
        <div className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
            <div className="w-full lg:w-1/2">
              <div className="rounded-[20px] bg-secondary-purple p-6 sm:p-8 md:p-10 shadow-xl">
                <img
                  src={newsImg}
                  alt="Medical Event"
                  className="rounded-[12px] border border-white w-full object-cover"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex flex-col gap-6 mt-6 lg:mt-0">
              {newsData.map((item, index) => (
                <div key={index}>
                  <h4 className="text-secondary-purple font-semibold text-sm sm:text-base mb-1">
                    {item.date}
                  </h4>
                  <p className="text-black text-sm sm:text-base leading-relaxed mb-2 break-words">
                    {item.title}
                  </p>
                  <div className="border-b border-secondary-purple" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsAndEvents;
