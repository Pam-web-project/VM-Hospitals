import React from "react";
import { Phone } from "lucide-react";
import { HERO_PAGE } from "@src/features/HomePageFeatures/constants/constants";
import { Link } from "react-router-dom";
function Card2() {
  return (
    <Link
      to={`tel:${HERO_PAGE.CONTACT_NO}`}
      className="card2-mobile absolute top-[40%] right-[1%] flex w-fit gap-4 border-1 py-3 px-3 rounded-4xl border-white bg-white/30 backdrop-blur-2xl shadow-xl cursor-pointer hover:scale-104 transition duration-600 ease-in-out"
    >
      <div>
        <p className="text-sm">{HERO_PAGE.CONTACT}</p>
        <p className="text-xs">{HERO_PAGE.CONTACT_NO}</p>
      </div>
      <Phone className="h-[30px] w-[30px]" />
    </Link>
  );
}

export default Card2;
