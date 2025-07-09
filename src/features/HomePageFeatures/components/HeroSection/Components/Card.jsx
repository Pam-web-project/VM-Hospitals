import React from "react";
import { ClipboardList } from "lucide-react";
import { HERO_PAGE } from "@src/features/HomePageFeatures/constants/constants";
import { useNavigate } from "react-router-dom";
function Card() {
  const navigate = useNavigate();
  return (
    <div
      className="card1-mobile absolute top-[35%] left-[2%] flex w-fit gap-4 py-4 px-2 rounded-4xl bg-white shadow-xl cursor-pointer hover:scale-104 transition duration-600 ease-in-out"
      onClick={() => navigate("/bookingappointment")}
    >
      <ClipboardList className="text-[#812da4] h-[30px] w-[30px]" />
      <div>
        <p className="text-sm">{HERO_PAGE.APPOINTMENT}</p>
        <p className="text-xs text-[#404040]">{HERO_PAGE.ONLINE}</p>
      </div>
    </div>
  );
}

export default Card;
