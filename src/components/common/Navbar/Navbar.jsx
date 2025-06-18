import React, { useRef, useState, useEffect } from "react";
import Group from "../../../assets/svg/Group.svg";
import FrameTop from "../../../assets/svg/Frame423.svg";
import FrameBottom from "../../../assets/svg/Frame425.svg";
import { NAVBAR_CONSTANTS } from "../../constants/constants.js";

const navItems = [
  NAVBAR_CONSTANTS.HOME,
  NAVBAR_CONSTANTS.ABOUT,
  NAVBAR_CONSTANTS.DEPARTENTS,
  NAVBAR_CONSTANTS.SERVICES,
  NAVBAR_CONSTANTS.BRANCHES,
  NAVBAR_CONSTANTS.CAREER,
];

const Navbar = () => {
  const [activeItem, setActiveItem] = useState("");
  const [borderStyle, setBorderStyle] = useState({ left: 0 });
  const itemRefs = useRef({});

  useEffect(() => {
    if (
      activeItem &&
      itemRefs.current[activeItem] &&
      activeItem !== NAVBAR_CONSTANTS.CONTACT
    ) {
      const el = itemRefs.current[activeItem];
      const { offsetLeft, offsetWidth } = el;
      // center the fixed border under the item
      setBorderStyle({ left: offsetLeft + offsetWidth / 2 - 20 }); // 40px width => 20px offset
    } else {
      setBorderStyle({ left: 0 });
    }
  }, [activeItem]);

  return (
    <nav className="relative w-full box-border px-7 py-4 font-poppins mt-4">
      <div className="flex items-center gap-4 justify-between">
        {/* Logo */}
        <img
          src={Group}
          alt="Top Left Decoration"
          className="h-[40px] md:h-[54px]"
        />

        {/* Navigation Container */}
        <div className="relative border border-[#9A9A9A] rounded-[6px] px-2 py-2 w-full max-w-[750px] h-[54px] flex items-center justify-center">
          {/* Top and Bottom Animated Border - Not for Contact */}
          {activeItem && activeItem !== NAVBAR_CONSTANTS.CONTACT && (
            <>
              <span
                className="absolute h-[2.7px] top-[-1.5px] w-10 rounded-full bg-[#8E44AD] transition-all duration-300 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)]"
                style={{ left: borderStyle.left }}
              />
              <span
                className="absolute h-[2.7px] bottom-[-1.5px] w-10 rounded-full bg-[#8E44AD] transition-all duration-300 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)]"
                style={{ left: borderStyle.left }}
              />
            </>
          )}

          {/* Nav Items */}
          <ul className="flex items-center justify-between bg-[#fcf6ff] w-full gap-x-[12px] text-[14px] h-full px-2 z-20">
            {navItems.map((item) => (
              <li
                key={item}
                ref={(el) => (itemRefs.current[item] = el)}
                onClick={() => setActiveItem(item)}
                className="cursor-pointer px-3 py-1 font-semibold text-black h-full flex items-center"
              >
                {item}
              </li>
            ))}

            {/* Contact Button - No active border */}
            <li
              ref={(el) => (itemRefs.current[NAVBAR_CONSTANTS.CONTACT] = el)}
              onClick={() => setActiveItem(NAVBAR_CONSTANTS.CONTACT)}
              className="bg-[#8E44AD] text-white px-4 py-[6px] rounded-[4px] cursor-pointer font-medium h-full flex items-center"
            >
              {NAVBAR_CONSTANTS.CONTACT}
            </li>
          </ul>

          {/* Corner Frames: only when no active item */}
          {!activeItem && (
            <>
              <img
                src={FrameTop}
                alt="Top Frame"
                className="absolute -top-[3.8px] -left-[3.4px] z-[10] w-[30px] h-[30px]"
              />
              <img
                src={FrameBottom}
                alt="Bottom Frame"
                className="absolute top-[26px] -right-[3.5px] z-[10] w-[30px] h-[30px]"
              />
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
