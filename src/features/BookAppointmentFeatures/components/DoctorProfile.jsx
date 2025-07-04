import { useState } from "react";
import { BiCalendarCheck } from "react-icons/bi";
import { FaUser, FaFacebookMessenger } from "react-icons/fa";
import {
  DOCTOR_PROFILE,
  EMPTY_MESSAGE,
} from "@src/features/BookAppointmentFeatures/constants/constants";
import { useNavigate } from "react-router-dom";
import { useDoctorList } from "@src/context/DoctorListContext";

const DoctorProfile = () => {
  const navigate = useNavigate();
  const { selectedDoctor } = useDoctorList();

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [activePopup, setActivePopup] = useState(null);

  if (!selectedDoctor) return null;

  const doctor = selectedDoctor;
  const MAX_MESSAGE_LENGTH = 250;

  const availableTimes = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  const handleSendMessage = () => {
    if (!message.trim()) {
      setError(EMPTY_MESSAGE.EMPTY_MESSAGE_FOUND);
      return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      setError(`Message must be under ${MAX_MESSAGE_LENGTH} characters.`);
      return;
    }

    alert(EMPTY_MESSAGE.MESSAGE_SENT);
    setMessage("");
    setActivePopup(null);
    setError("");
  };

  const handleDateTimeSelect = (date, time) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setActivePopup(null);
  };

  return (
    <div className="bg-secondary-purple flex justify-center items-center pt-6 px-4 pb-6 rounded-md">
      <div className="w-full max-w-[950px] flex flex-wrap justify-between items-start gap-4">
        <div className="w-full sm:w-[32%] flex flex-col items-center text-white text-center gap-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-[40%] sm:w-[50%] aspect-square rounded-full object-cover object-top"
          />
          <div>
            <h2 className="text-[18px] font-semibold font-poppins">
              {doctor.name}
            </h2>
            <p className="mt-1 text-[15px] font-normal font-poppins text-transparent-purple">
              {doctor.title}
            </p>

            <div className="mt-4 flex justify-center items-center gap-4 text-white relative">
              <BiCalendarCheck
                size={24}
                className="cursor-pointer hover:text-lightest-purple"
                onClick={() =>
                  setActivePopup((prev) =>
                    prev === "calendar" ? null : "calendar"
                  )
                }
              />

              <FaUser
                size={18}
                className="cursor-pointer hover:text-lightest-purple"
                onClick={() => navigate(`/bookingsummary/${doctor.id}`)}
              />

              <FaFacebookMessenger
                size={18}
                className="cursor-pointer hover:text-lightest-purple"
                onClick={() => {
                  setActivePopup((prev) =>
                    prev === "message" ? null : "message"
                  );
                  setError("");
                }}
              />

              {activePopup === "calendar" && (
                <div className="absolute top-8 left-0 mt-2 bg-white text-black p-4 rounded shadow-md z-10 w-[320px]">
                  <p className="text-sm font-semibold mb-2">
                    {DOCTOR_PROFILE.SELECT_DATE}
                  </p>
                  <div className="grid grid-cols-2 gap-4 max-h-[250px] overflow-y-auto">
                    <div className="flex flex-col gap-1">
                      {Array.from({ length: 14 }, (_, i) => {
                        const date = new Date();
                        date.setDate(date.getDate() + i);
                        const formatted = date.toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "short",
                        });
                        return (
                          <button
                            key={i}
                            onClick={() => setSelectedDate(formatted)}
                            className="text-sm text-left p-1 rounded hover:bg-purple-100"
                          >
                            {formatted}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-col gap-1">
                      {availableTimes.map((time, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            if (selectedDate)
                              handleDateTimeSelect(selectedDate, time);
                          }}
                          className="text-sm text-left p-1 rounded hover:bg-purple-100"
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {selectedDate && selectedTime && (
              <p className="mt-2 text-sm text-white">
                {DOCTOR_PROFILE.SELECTED}{" "}
                <span className="font-semibold">
                  {selectedDate}, {selectedTime}
                </span>
              </p>
            )}

            {activePopup === "message" && (
              <div className="mt-2 p-3 bg-white text-black rounded shadow-md w-[240px]">
                <textarea
                  className="w-full h-[60px] p-2 border rounded text-sm resize-none"
                  placeholder="Type your message..."
                  value={message}
                  maxLength={MAX_MESSAGE_LENGTH}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (e.target.value.trim()) setError("");
                  }}
                />
                <div className="text-right text-xs text-gray-500">
                  {message.length}/{MAX_MESSAGE_LENGTH}
                </div>
                {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
                <div className="flex justify-end mt-2">
                  <button
                    className="px-3 py-1 bg-secondary-purple text-white rounded text-sm hover:bg-purple-700"
                    onClick={handleSendMessage}
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            <p className="mt-3 text-[15px] font-semibold font-poppins text-white">
              {doctor.reviews} {DOCTOR_PROFILE.REVIEW}
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start w-full sm:w-[40%] relative">
          <div className="w-[1px] h-[260px] bg-white/40 hidden sm:block" />
          <div className="w-full flex flex-col gap-4 text-white relative">
            <button
              onClick={() => navigate(`/bookingsummary/${doctor.id}`)}
              className="w-[120px] h-[40px] rounded border border-white bg-secondary-purple text-white font-semibold text-[15px] font-poppins flex items-center justify-center gap-2 cursor-pointer 
                transition-all duration-400 sm:absolute sm:top-0 sm:right-0 mt-4 sm:mt-0 mx-auto sm:mx-0 hover:scale-103"
            >
              {DOCTOR_PROFILE.VIEWPROFILE}
            </button>

            <div className="h-[40px]" />

            <div className="w-full flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-lightest-purple font-poppins">
                {DOCTOR_PROFILE.DEGREE}
              </p>
              <p className="text-[15px] font-semibold text-white font-poppins">
                {doctor.qualification}
              </p>
            </div>

            <div className="w-full flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-lightest-purple font-poppins">
                {DOCTOR_PROFILE.SPECIALITY}
              </p>
              <p className="text-[15px] font-semibold text-white font-poppins">
                {doctor.title}
              </p>
            </div>

            <div className="w-full flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-lightest-purple font-poppins">
                {DOCTOR_PROFILE.CHAMBER}
              </p>
              <p className="text-[15px] font-semibold text-white font-poppins">
                {DOCTOR_PROFILE.VADAMALAYAN_HOSPITAL}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
