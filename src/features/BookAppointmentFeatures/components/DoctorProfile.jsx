import { BiCalendarCheck } from "react-icons/bi";
import { FaUser, FaFacebookMessenger } from "react-icons/fa";
import { DOCTOR_PROFILE } from "@src/features/BookAppointmentFeatures/constants/constants";

const DoctorProfile = ({ doctor }) => {
  if (!doctor) return null;

  return (
    <div className="bg-[#8E44AD] w-[870px] h-[330px] flex justify-center items-center pt-6 rounded-md">
      <div className="w-full max-w-[820px] h-full flex justify-between items-start">
        <div className="w-[200px] flex flex-col gap-4 text-white text-center">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-[110px] h-[110px] rounded-full object-cover mx-auto"
          />
          <div>
            <h2 className="text-[18px] font-semibold font-poppins leading-none">
              {doctor.name}
            </h2>
            <p className="mt-1 text-[15px] font-normal font-poppins text-[#F0CBFFC9]">
              {doctor.title}
            </p>

            <div className="mt-4 flex justify-center items-center gap-4">
              <BiCalendarCheck size={24} color="#FFFFFF" />
              <FaUser size={18} color="#FFFFFF" />
              <FaFacebookMessenger size={18} color="#FFFFFF" />
            </div>

            <p className="mt-3 text-[15px] font-normal font-poppins text-[#F0CBFFC9]">
              {doctor.reviews} {DOCTOR_PROFILE.REVIEW}
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start h-[260px]">
          <div className="w-[1px] h-full bg-white/40" />

          <div className="w-[370px] h-full flex flex-col gap-4 relative text-white">
            <button className="absolute top-0 right-0 w-[120px] h-[40px] rounded border border-white bg-[#8E44AD] text-white font-semibold text-[15px] font-poppins flex items-center justify-center gap-2">
              {DOCTOR_PROFILE.VIEWPROFILE}
            </button>

            <div className="h-[40px]" />

            <div className="w-[120px] flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-[#F0CBFF73] font-poppins">
                {DOCTOR_PROFILE.DEGREE}
              </p>
              <p className="text-[15px] font-semibold text-white font-poppins">
                {DOCTOR_PROFILE.DEGDETAILS}
              </p>
            </div>

            <div className="w-[180px] flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-[#F0CBFF73] font-poppins">
                {DOCTOR_PROFILE.SPECIALITY}
              </p>
              <p className="text-[15px] font-semibold text-white font-poppins">
                {doctor.title}
              </p>
            </div>

            <div className="w-[340px] flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-[#F0CBFF73] font-poppins">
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
