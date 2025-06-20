import React from "react";
import { Search } from "lucide-react";
import { HERO_PAGE } from "@src/features/HomePageFeatures/constants/constants";
function Card3() {
  return (
    <div className="absolute top-[4%] left-[2%] -z-20 flex w-fit gap-4  py-4 px-2 rounded-4xl bg-white shadow-xl cursor-pointer hover:scale-110 transition duration-300 ease-in-out">
      <Search className="text-[#812da4] h-[30px] w-[30px]" />
      <div>
        <p className="text-sm">{HERO_PAGE.DOCTORS}</p>
        <p className="text-xs text-[#404040]">{HERO_PAGE.CARE}</p>
      </div>
    </div>
  );
}

export default Card3;
