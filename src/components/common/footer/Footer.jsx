import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import Group from "@src/assets/Png/Group.png";
import Scan1 from "@src/assets/Png/Scan1.png";
import Scan2 from "@src/assets/Png/Scan2.png";
import Plant from "@src/assets/Png/Plant.png";
import Facebook from "@src/assets/Png/Facebook.png";
import LinkedIn from "@src/assets/Png/LinkedIn.png";
import Twitter from "@src/assets/Png/Twitter.png";
import Instagram from "@src/assets/Png/Instagram.png";
import globe from "@src/assets/Png/globe.png";
import { FOOTER_CONSTANTS } from "@src/components/constants/constants";
import "./Footer.css";

const socialIcons = [
  { icon: Facebook, url: "https://www.facebook.com/" },
  { icon: LinkedIn, url: "https://www.linkedin.com/" },
  { icon: Twitter, url: "https://www.twitter.com/" },
  { icon: Instagram, url: "https://www.instagram.com/" },
];

const Footer = () => {
  const [showTopButton, setShowTopButton] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(
    localStorage.getItem("preferredLang") || "en"
  );
  const dropdownRef = useRef(null);

  const handleLangChange = (code) => {
    setSelectedLang(code);
    localStorage.setItem("preferredLang", code);
    document.cookie = `googtrans=/en/${code}; path=/`;
    window.location.reload();
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="career" className="section-offset">
      <div className="footer-container relative w-full mx-auto overflow-hidden px-4 py-6 sm:px-8 lg:px-16 h-[800px] md:h-110 lg:h-110 xl:h-[445.47px]">
        <div className="footer-circle hidden absolute -left-[600px] -top-[120px] w-[1100px] h-[750px] xl:-left-[600px] xl:-top-[90px] xl:w-[1120px] xl:h-[690px] lg:-left-[400px] lg:-top-[100px] lg:w-[900px] lg:h-[700px] md:-left-[190px] md:-top-[80px] md:w-[640px] md:h-[660px] rounded-full border-[1.11px] border-primary-purple" />

        <svg
          className="footer-svg absolute -left-[150px] top-[-10px] sm:top-[-120px] w-[200px] xl:top-[-70px] lg:top-[-40px] lg:h-[580px] lg:w-[600px] md:h-[580px] md:w-[550px] md:top-[-40px] h-[370px] xl:h-[650px] w-[700px]"
          viewBox="0 0 743 719"
        >
          <ellipse
            opacity="0.2"
            cx="247.876"
            cy="364.526"
            rx="494.663"
            ry="440.756"
            fill="url(#paint0_linear)"
          />
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="-499.162"
              y1="340.525"
              x2="0.434683"
              y2="1083.46"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--color-primary-purple)" />
              <stop offset="1" stopColor="var(--color-light-purple)" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-10 flex flex-col md:flex-row sm:flex-row justify-between gap-10 md:mt-5 lg:mt-15">
          <div className="footer-logo-section flex flex-col gap-10">
            <div className="flex items-start gap-4 md:mt-10 mt-5 lg:mt-0 xl:mt-0">
              <Link to="/" onClick={scrollToTop}>
                <img
                  src={Group}
                  alt="Logo"
                  className="w-14 h-14 lg:w-[50px] lg:h-[50px]"
                />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-primary-purple font-poppins">
                  {FOOTER_CONSTANTS.TITLE1}
                </h1>
                <p className="text-sm font-bold text-primary-purple font-poppins">
                  {FOOTER_CONSTANTS.TITLE2}
                </p>
              </div>
            </div>

            <div className="footer-locations flex gap-8 mt-5 lg:gap-20 xl:gap-16">
              {Object.values(FOOTER_CONSTANTS.LOCATIONS).map((loc, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <img
                    src={index === 0 ? Scan1 : Scan2}
                    alt="QR"
                    className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] cursor-pointer"
                  />
                  <div className="font-bold text-[15px] text-primary-purple">
                    {loc.title}
                  </div>
                  <div className="text-xs font-medium leading-[18px] text-gray font-poppins space-y-1 whitespace-nowrap">
                    {loc.address.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-links flex flex-col md:flex-col lg:flex-row xl:justify-between items-start gap-10 md:ml-10 lg:mt-10 mt-10 md:mt-0 ml-10 lg:ml-15 w-full xl:ml-65 md:ml-30">
            <div className="flex sm:flex-row gap-10 xl:items-center">
              {["COMPANY", "SERVICES"].map((section, i) => (
                <div key={section} className={i === 1 ? "md:ml-6 lg:ml-5" : ""}>
                  <h3 className="font-semibold mb-3 text-base text-primary-purple font-Lato">
                    {FOOTER_CONSTANTS[`${section}_HEADING`]}
                  </h3>
                  <ul className="space-y-4 text-xs text-dark-gary font-normal font-Lato">
                    {[...Array(4)].map((_, i) => (
                      <li
                        key={i}
                        className="whitespace-nowrap hover:text-primary-purple hover:underline transition duration-500"
                      >
                        {FOOTER_CONSTANTS.COMPANY_DETAILS}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="footer-social-icons  flex flex-col items-center lg:items-end xl:items-end gap-4">
              <div className="flex gap-5">
                {socialIcons.map((item, i) => (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                  >
                    <img src={item.icon} alt="social" />
                  </a>
                ))}
              </div>

              <div className="relative w-[220px] z-50" ref={dropdownRef}>
                <img
                  src={globe}
                  alt="globe"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
                />
                <div
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="cursor-pointer h-8 pl-10 pr-8 rounded border border-primary-purple text-sm font-medium appearance-none flex items-center justify-between bg-white"
                >
                  <span className="truncate">
                    {
                      FOOTER_CONSTANTS.LANGUAGES.find(
                        (l) => l.code === selectedLang
                      )?.label
                    }
                  </span>
                  <MdKeyboardArrowDown
                    className="absolute right-2 text-dark-gary"
                    size={25}
                  />
                </div>

                {dropdownOpen && (
                  <ul className="absolute top-full left-0 mt-1 w-full bg-white border border-primary-purple rounded shadow-md max-h-[150px] overflow-y-auto">
                    {FOOTER_CONSTANTS.LANGUAGES.map((lang) => (
                      <li
                        key={lang.code}
                        onClick={() => handleLangChange(lang.code)}
                        className="notranslate px-4 py-1 text-sm hover:bg-primary-purple hover:text-white cursor-pointer"
                      >
                        {lang.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=support@vadamalayanhospitals.com&su="
                target="_blank"
                className="text-xs font-normal  mb-4 text-primary-purple hover:underline cursor-pointer"
              >
                support@vadamalayanhospitals.com
              </a>
              <div className="footer-plant-image relative -top-13 left-10 sm:left-2 md:left-14 lg:left-0 xl:left-20">
                <img
                  src={Plant}
                  alt="Plant"
                  className="w-[280px] md-w-[150px] lg:block hidden"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[440px] left-0 w-full h-[250px] bg-white" />
      </div>

      {showTopButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-3 right-3 z-[9999] bg-primary-purple text-white p-3 rounded-full shadow-lg hover:bg-dark-purple transition-all"
          aria-label="Go to top"
        >
          <MdKeyboardArrowUp size={18} />
        </button>
      )}
    </div>
  );
};

export default Footer;
