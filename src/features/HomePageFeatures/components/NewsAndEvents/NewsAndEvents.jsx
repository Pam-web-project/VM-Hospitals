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
    <section className="w-[1440px] bg-white py-12 px-4 relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-0 relative bg-[#FCF6FF] rounded-xl">
        <div className="flex justify-between items-start m-8">
          <div className="m-10 mt-15">
            <h2 className="text-3xl font-semibold text-black mb-3">
              {NEWSANDEVENTS.HEADING}
            </h2>
            <p className="text-gray-600">{NEWSANDEVENTS.SUB_HEADING}</p>
          </div>
          <div className="p-5 border border-[#8938AA] rounded-full m-8 mt-15">
            <ArrowUpRight className="text-[#8938AA]" size={25} />
          </div>
        </div>
        <div className="rounded-xl bg-[#FCF6FF] p-5 lg:p-10">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            <div className="flex-shrink-0">
              <div className="rounded-[20px] bg-[#8938AA] p-12 shadow-4xl w-fit">
                <img
                  src={newsImg}
                  alt="Medical Template"
                  className="rounded-[12px] border border-white w-full max-w-[550px]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-6 w-full mt-5 lg:mt-5">
              {newsData.map((item, index) => (
                <div key={index}>
                  <h4 className="text-[#8938AA] font-semibold text-base mb-1">
                    {item.date}
                  </h4>
                  <p className="text-black text-sm leading-relaxed mb-2">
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
