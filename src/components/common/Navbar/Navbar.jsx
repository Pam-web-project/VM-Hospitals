import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Group from "@src/assets/svg/Group.svg";
import FrameTop from "@src/assets/svg/Frame423.svg";
import FrameBottom from "@src/assets/svg/Frame425.svg";
import { NAVBAR_ITEMS } from "@src/components/constants/constants";
import Button from "@src/components/common/Button";

const Navbar = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [highlightLeft, setHighlightLeft] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const itemRefs = useRef({});
  const sectionRefs = useRef({});
  const pendingScrollTarget = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    NAVBAR_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionRefs.current[id] = el;
    });
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome || isMobile) return setHighlightLeft(0);
    const el = itemRefs.current[activeItem];
    if (el && activeItem !== "Contact Us") {
      const { offsetLeft, offsetWidth } = el;
      setHighlightLeft(offsetLeft + offsetWidth / 2 - 20);
    }
  }, [activeItem, isHome, isMobile]);

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      for (const { label, id } of NAVBAR_ITEMS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            setActiveItem(label);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (isHome && pendingScrollTarget.current) {
      const id = pendingScrollTarget.current;
      requestAnimationFrame(() => {
        const el = sectionRefs.current[id];
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          const match = NAVBAR_ITEMS.find((item) => item.id === id);
          if (match) setActiveItem(match.label);
        }
        pendingScrollTarget.current = null;
      });
    }
  }, [isHome]);

  const handleNavClick = useCallback(
    (id, label) => {
      setActiveItem(label);
      setMenuOpen(false);

      if (!isHome) {
        pendingScrollTarget.current = id;
        navigate("/");
      } else {
        const el = sectionRefs.current[id];
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [isHome, navigate]
  );

  const handleLogoClick = () => {
    if (!isHome) {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isHighlightVisible =
    activeItem && activeItem !== "Contact Us" && isHome && !isMobile;

  const showCornerFrames = !isMobile && (!activeItem || !isHome);

  return (
    <nav
      role="navigation"
      aria-label="Main Navigation"
      className="fixed top-0 left-0 right-0 z-50 bg-white  px-4 md:px-7 py-7 md: font-poppins font-medium"
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <img
          src={Group}
          alt="Logo"
          onClick={handleLogoClick}
          className="h-[40px] md:h-[54px] cursor-pointer"
        />

        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute md:static top-full right-0 w-fit md:w-auto bg-white md:bg-transparent p-2 md:px-0 md:pt-0 md:pb-0 shadow-md md:shadow-none transition-all duration-300 md:flex`}
        >
          <div
            className={`relative w-full md:max-w-[700px] flex flex-col md:flex-row items-end md:items-center ${
              isMobile
                ? "p-2"
                : "border border-[#B3B3B3] rounded-[6px] px-2 py-2"
            }`}
          >
            {showCornerFrames && (
              <>
                <img
                  src={FrameTop}
                  alt="Top Frame"
                  className="absolute -top-[3.8px] -left-[3.4px] z-10 w-[30px] h-[30px]"
                />
                <img
                  src={FrameBottom}
                  alt="Bottom Frame"
                  className="absolute -bottom-[3.5px] -right-[3.5px] z-10 w-[30px] h-[30px]"
                />
              </>
            )}

            {isHighlightVisible && (
              <>
                <span
                  className="absolute h-[2.5px] w-10 rounded-full bg-secondary-purple transition-all duration-500 ease-in-out"
                  style={{ left: `${highlightLeft}px`, top: "-1.8px" }}
                />
                <span
                  className="absolute h-[2.5px] w-10 rounded-full bg-secondary-purple transition-all duration-500 ease-in-out"
                  style={{ left: `${highlightLeft}px`, bottom: "-1.5px" }}
                />
              </>
            )}

            <ul className="flex flex-col md:flex-row items-end md:items-center bg-tertiary-purple text-[14px] gap-2 md:gap-0  z-20">
              {NAVBAR_ITEMS.filter(({ label }) => label !== "Contact Us").map(
                ({ label, id }) => (
                  <li
                    key={label}
                    ref={(el) => (itemRefs.current[label] = el)}
                    className="w-fit"
                    onClick={() => handleNavClick(id, label)}
                    role="button"
                    tabIndex={0}
                    aria-current={activeItem === label ? "page" : undefined}
                  >
                    <span className="text-right px-3 py-1 cursor-pointer text-black hover:text-secondary-purple hover:bg-gray-100 transition-all duration-200 block">
                      {label}
                    </span>
                  </li>
                )
              )}

              <li
                ref={(el) => (itemRefs.current["Contact Us"] = el)}
                className="w-fit"
                onClick={() => handleNavClick("contact", "Contact Us")}
              >
                <Button
                  title="Contact Us"
                  aria-label="Contact Us"
                  className="z-20 text-sm px-4 py-[6px] bg-secondary-purple rounded-md"
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
