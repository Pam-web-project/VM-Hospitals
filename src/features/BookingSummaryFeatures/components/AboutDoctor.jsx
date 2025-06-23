import Doctor from "@src/assets/jpg/Doctor.jpg";
import { CONSTANT_BOOKINGSUMMARY_ABOUT } from "@src/features/BookingSummaryFeatures/constants/constants";
import "@src/features/BookingSummaryFeatures/styles/styles.css";
const AboutDoctor = () => {
  return (
    <div className="flex flex-col md:flex-row w-full bg-white  gap-18 py-10 items-start md:items-start mx-20">
      <div className="w-full md:w-[33%]  rounded shadow-lg p-5 bg-[rgba(253,247,255,1)]">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-xl font-semibold font-Source_Sans_Pro text-black">
              {CONSTANT_BOOKINGSUMMARY_ABOUT.OFFICE}
            </span>
            <span className="text-sm font-semibold font-Source_Sans_Pro text-medium-gray ">
              {CONSTANT_BOOKINGSUMMARY_ABOUT.PHOTOS}
            </span>
          </div>
          <img
            src={Doctor}
            alt="Doctor"
            className="w-full  object-cover rounded"
          />
        </div>
      </div>
      <div className="w-full md:w-[62%] flex flex-col gap-2">
        <div className="text-xl md:text-2xl font-semibold font-Poppins">
          {CONSTANT_BOOKINGSUMMARY_ABOUT.ABOUT}
        </div>
        <p className="text-xl md:text-lg text-dark-gary leading-relaxed font-Poppins">
          {CONSTANT_BOOKINGSUMMARY_ABOUT.PARAGRAPH}
        </p>
      </div>
    </div>
  );
};
export default AboutDoctor;
