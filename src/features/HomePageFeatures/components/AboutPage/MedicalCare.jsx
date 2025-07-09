import clipboardIcon from "@src/assets/svg/clipboardIcon.svg";
import { ABOUTUS } from "@src/features/HomePageFeatures/constants/AboutConstant";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

function MedicalCare() {
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [bookingTime, setBookingTime] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const dropdownRef = useRef(null);

  const handleToggle = () => setIsOpen(!isOpen);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Tour booked on ${bookingDate} at ${bookingTime}`);
    setShowModal(false);
    setBookingTime("");
    setBookingDate("");
  };
  return (
    <>
      <div className="w-[280px] xl:w-[280px]  h-[140px]  xl:h-[140px] lg:w-[250px] lg:h-[120px] bg-[var(--color-primary-purple)]  rounded-3xl  shadow-lg transition-transform duration-300 hover:scale-105">
        <div className="flex gap-3 items-center   p-2 bg-white rounded-t-3xl  ">
          <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[var(--color-dark-indigo)]">
            <img
              src={clipboardIcon}
              alt="icons"
              className=" w-5 h-8 rounded-full "
            />
          </div>
          <div className="flex flex-col ">
            <h3 className="text-xs xl:text-[14px] lg:text-[12px] font-medium text-[var(--color-dark-gray)] ">
              {ABOUTUS.COMPONENT2_HEADING}
            </h3>
            <h5 className="text-xs text-[var(--color-medium-gray)]">
              {ABOUTUS.COMPONENT2_SUB_HEADING}
            </h5>
          </div>
        </div>
        <div className="text-[var(--color-white)] px-2 py-2 ">
          <h2 className="text-md lg:text-[12px] xl:text-[14px]   font-normal tracking-widest p-2">
            {ABOUTUS.COMPONENT2_TEXT}
          </h2>
        </div>
      </div>
      <div className="relative inline-block text-left" ref={dropdownRef}>
        <button
          onClick={handleToggle}
          className="bg-[var(--color-primary-purple)] text-white  xl:px-9 px-6 py-2 rounded-full flex items-center gap-2 transition"
        >
          Schedule Hospital Tour
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-10 mt-2 w-56 rounded-md shadow-lg bg-[var(--color-primary-purple)] ring-1 ring-black ring-opacity-5">
            <div className="py-2 text-sm text-[var(--color-white)]">
              <button
                onClick={() => {
                  setShowModal(true);
                  setIsOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 hover:text-black font-poppins"
              >
                Book Appointment Timing
              </button>
              <Link
                to="#gallery"
                className="block px-4 py-2 hover:bg-gray-100 hover:text-black font-poppins"
              >
                View Hospital Gallery
              </Link>
              <Link
                to="/contactus"
                className="block px-4 py-2 hover:bg-gray-100 hover:text-black font-poppins"
              >
                Enquire Us
              </Link>
            </div>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-80 space-y-4">
              <h2 className="text-lg font-semibold text-center">
                Book Hospital Tour
              </h2>
              <form onSubmit={handleBookingSubmit} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium">
                    Select Date:
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    required
                    className="w-full mt-1 border rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">
                    Select Time:
                  </label>
                  <input
                    type="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    required
                    className="w-full mt-1 border rounded px-2 py-1"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-[var(--color-primary-purple)] text-white rounded hover:bg-purple-700"
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default MedicalCare;
