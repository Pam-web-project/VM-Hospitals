import { BiCalendarCheck } from "react-icons/bi";
import { FaUser, FaFacebookMessenger } from "react-icons/fa";
import { DOCTOR_PROFILE } from "@src/features/BookAppointmentFeatures/constants/constants";
import { useNavigate } from "react-router-dom";
import { useDoctorList } from "@src/context/DoctorListContext";

const DoctorProfile = () => {
  const navigate = useNavigate();
  const { selectedDoctor } = useDoctorList();

  if (!selectedDoctor) return null;

  const doctor = selectedDoctor;

  return (
    <div className="bg-secondary-purple w-full flex justify-center items-center pt-6 px-4 pb-6 rounded-md">
      <div className="w-full max-w-[950px] flex flex-wrap justify-between items-start gap-4">
        <div className="w-full sm:w-[32%] flex flex-col items-center text-white text-center gap-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-[40%] sm:w-[50%] aspect-square rounded-full object-cover object-top"
          />

          <div>
            <h2 className="text-[18px] font-semibold font-poppins leading-none">
              {doctor.name}
            </h2>
            <p className="mt-1 text-[15px] font-normal font-poppins text-transparent-purple">
              {doctor.title}
            </p>

            <div className="mt-4 flex justify-center items-center gap-4 text-white">
              <BiCalendarCheck size={24} />
              <FaUser size={18} />
              <FaFacebookMessenger size={18} />
            </div>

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
                transition-all duration-400
                sm:absolute sm:top-0 sm:right-0
                mt-4 sm:mt-0
                mx-auto sm:mx-0
                hover:scale-105
              "
            >
              {DOCTOR_PROFILE.VIEWPROFILE}
            </button>

            <div className="h-[40px]" />

            <div className="w-full flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-lightest-purple font-poppins">
                {DOCTOR_PROFILE.DEGREE}
              </p>
              <p className="text-[15px] font-semibold text-white font-poppins">
                {DOCTOR_PROFILE.DEGDETAILS}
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
