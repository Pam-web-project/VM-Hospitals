import React from "react";
import { Phone } from "lucide-react";
import { HERO_PAGE } from "../../HomePageFeatures/constants/constants";
function Card2() {
  return (
    <div className="absolute top-[40%] right-[1%] flex w-fit gap-4 border-1 py-3 px-3 rounded-4xl border-white bg-white/30 backdrop-blur-2xl shadow-xl cursor-pointer hover:scale-110 transition duration-600 ease-in-out">
      <div>
        <p className="text-sm">{HERO_PAGE.CONTACT}</p>
        <p className="text-xs">{HERO_PAGE.CONTACT_NO}</p>
      </div>
      <Phone style={{ height: "30px", width: "30px" }} />
    </div>
  );
}

export default Card2;
