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
  const [highlightStyle, setHighlightStyle] = useState({ left: 0, width: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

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

  useEffect(() => {
    if (!isHome || isMobile || !activeItem || activeItem === "Contact Us") {
      setHighlightStyle({ left: 0, width: 0 });
      return;
    }

    const el = itemRefs.current[activeItem];
    if (el) {
      const { offsetLeft, offsetWidth } = el;
      setHighlightStyle({
        left: offsetLeft,
        width: offsetWidth,
      });
    }
  }, [activeItem, isHome, isMobile]);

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

  const showHighlight =
    isHome && !isMobile && activeItem && activeItem !== "Contact Us";
  const showCorners = !isMobile && (!activeItem || !isHome);

  return (
    <nav className="fixed top-0 left-0 right-0 z-2 bg-white px-4 md:px-7 py-6 font-poppins font-medium">
      <div className=" mx-auto flex items-center justify-between">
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
          } absolute md:static top-full right-0 w-fit md:w-auto bg-white md:bg-transparent p-2 md:p-0 shadow-md md:shadow-none md:flex`}
        >
          <div
            className={`relative w-full md:max-w-[800px] flex flex-col md:flex-row items-end md:items-center ${
              isMobile
                ? "p-2"
                : "border border-[#B3B3B3] rounded-[8px] px-3 py-3"
            }`}
          >
            {showCorners && (
              <>
                <img
                  src={FrameTop}
                  alt="Top Frame"
                  className="absolute -top-[4px] -left-[4px] z-0 w-[30px] h-[30px]"
                />
                <img
                  src={FrameBottom}
                  alt="Bottom Frame"
                  className="absolute -bottom-[4px] -right-[4px] z-0 w-[30px] h-[30px]"
                />
              </>
            )}

            {showHighlight && (
              <>
                <span
                  className="absolute h-[2.5px] rounded-full bg-secondary-purple transition-all duration-500 ease-in-out"
                  style={{
                    left: `${highlightStyle.left}px`,
                    width: `${highlightStyle.width}px`,
                    top: "-2px",
                  }}
                />
                <span
                  className="absolute h-[3px] rounded-full bg-secondary-purple transition-all duration-500 ease-in-out"
                  style={{
                    left: `${highlightStyle.left}px`,
                    width: `${highlightStyle.width}px`,
                    bottom: "-2px",
                  }}
                />
              </>
            )}

            <ul className="flex flex-col md:flex-row items-end md:items-center bg-tertiary-purple text-[14px] gap-2 md:gap-0 z-1">
              {NAVBAR_ITEMS.filter(({ label }) => label !== "Contact Us").map(
                ({ label, id }) => (
                  <li
                    key={label}
                    ref={(el) => (itemRefs.current[label] = el)}
                    className="px-4 py-1 cursor-pointer"
                    onClick={() => handleNavClick(id, label)}
                    role="button"
                    tabIndex={0}
                  >
                    <span className="text-black hover:text-secondary-purple transition-all duration-200 block">
                      {label}
                    </span>
                  </li>
                )
              )}

              <li
                ref={(el) => (itemRefs.current["Contact Us"] = el)}
                className="ml-2"
                onClick={() => handleNavClick("contact", "Contact Us")}
              >
                <Button
                  title="Contact Us"
                  aria-label="Contact Us"
                  className="z-1 text-sm px-4 py-[6px] bg-secondary-purple rounded-r-sm"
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
