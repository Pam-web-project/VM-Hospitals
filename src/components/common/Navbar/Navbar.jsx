import { useEffect, useRef, useState } from "react";
import { Link } from "react-scroll";
import Group from "@src/assets/svg/Group.svg";
import FrameTop from "@src/assets/svg/Frame423.svg";
import FrameBottom from "@src/assets/svg/Frame425.svg";
import { NAVBAR_ITEMS } from "@src/components/constants/constants";

const Navbar = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [highlightLeft, setHighlightLeft] = useState(0);
  const itemRefs = useRef({});

  useEffect(() => {
    const el = itemRefs.current[activeItem];
    if (el && activeItem !== "Contact Us") {
      const { offsetLeft, offsetWidth } = el;
      setHighlightLeft(offsetLeft + offsetWidth / 2 - 20);
    } else {
      setHighlightLeft(0);
    }
  }, [activeItem]);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white z-50 box-border px-7 py-4 font-poppins mt-0 w-full shadow-sm">
      <div className="flex items-center justify-between gap-4 max-w-[1440px] mx-auto">
        {/* Logo */}
        <img src={Group} alt="Logo" className="h-[40px] md:h-[54px]" />

        {/* Nav Container */}
        <div className="relative border border-[#9A9A9A] rounded-[6px] px-2 py-2 w-full max-w-[700px] h-[54px] flex items-center">
          {/* Highlight Bars */}
          {activeItem && activeItem !== "Contact Us" && (
            <>
              <span
                className="absolute h-[2.5px] w-10 rounded-full bg-[#8E44AD] transition-all duration-500 ease-in-out"
                style={{ left: `${highlightLeft}px`, top: "-1.5px" }}
              />
              <span
                className="absolute h-[2.5px] w-10 rounded-full bg-[#8E44AD] transition-all duration-500 ease-in-out"
                style={{ left: `${highlightLeft}px`, bottom: "-1.5px" }}
              />
            </>
          )}

          <div className="flex items-center justify-between w-full h-full bg-[#fcf6ff] rounded-r-[4px] z-20">
            {/* Left nav items */}
            <ul className="flex items-center gap-x-[12px] text-[14px] h-full">
              {NAVBAR_ITEMS.slice(0, -1).map(({ label, id }) => (
                <li
                  key={label}
                  ref={(el) => (itemRefs.current[label] = el)}
                  className="h-full flex items-center"
                >
                  <Link
                    to={id}
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={100}
                    onSetActive={() => setActiveItem(label)}
                    className={`cursor-pointer text-black font-semibold px-2 py-1 whitespace-nowrap ${
                      activeItem === label ? "text-[#8E44AD]" : ""
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact Us CTA */}
            <div
              ref={(el) => (itemRefs.current["Contact Us"] = el)}
              className="h-full flex items-center"
            >
              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                onSetActive={() => setActiveItem("Contact Us")}
                className="bg-[#8E44AD] text-white px-4 py-[6px] rounded-r-[4px] cursor-pointer font-semibold h-full flex items-center whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Corner Frames (Only when no item is active) */}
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
