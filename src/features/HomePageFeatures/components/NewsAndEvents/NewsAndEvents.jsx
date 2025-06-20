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
    <section className="w-full max-w-[1440px] mx-auto bg-white py-12 px-4 md:px-8 lg:px-16 relative">
      <div className="bg-[#FCF6FF] rounded-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 md:p-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-black mb-2">
              {NEWSANDEVENTS.HEADING}
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              {NEWSANDEVENTS.SUB_HEADING}
            </p>
          </div>
          <div className="p-3 border border-[#8938AA] rounded-full">
            <ArrowUpRight className="text-[#8938AA]" size={24} />
          </div>
        </div>
        <div className="p-4 md:p-6 lg:p-10">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
            <div className="w-full lg:w-1/2">
              <div className="rounded-[20px] bg-[#8938AA] p-6 md:p-10 shadow-xl">
                <img
                  src={newsImg}
                  alt="Medical Event"
                  className="rounded-[12px] border border-white w-full"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex flex-col gap-6 mt-6 lg:mt-0">
              {newsData.map((item, index) => (
                <div key={index}>
                  <h4 className="text-[#8938AA] font-semibold text-sm md:text-base mb-1">
                    {item.date}
                  </h4>
                  <p className="text-black text-sm md:text-base leading-relaxed mb-2">
                    {item.title}
                  </p>
                  <div className="border-b border-[#8938AA]" />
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
