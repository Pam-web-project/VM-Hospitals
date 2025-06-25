import { DOCTOR_CARD } from "@src/features/BookAppointmentFeatures/constants/constants";
import { useDoctorList } from "@src/context/DoctorListContext";

const DoctorCard = ({ doctor, onClick }) => {
  const { selectedDoctor, setSelectedDoctor } = useDoctorList();

  const isSelected = selectedDoctor?.id === doctor.id;

  const handleClick = () => {
    setSelectedDoctor(doctor);
    if (onClick) onClick();
  };

  return (
    <div
      onClick={handleClick}
      className={`relative cursor-pointer border shadow-md transition-all w-full h-[300px] px-6 py-6 flex flex-col items-center
        ${
          isSelected
            ? "border-secondary-purple bg-lightest-purple"
            : "border-light-border-gray bg-white hover:shadow-lg"
        }
      `}
    >
      <div className="relative w-full flex flex-col items-center gap-0">
        <div className="absolute top-0 right-0 w-[60px] h-[24px] bg-secondary-purple rounded-sm border-b border-black/10 flex items-center justify-center text-white font-semibold text-xs font-poppins">
          ★ {doctor.rating.toFixed(1)}
        </div>

        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-[130px] h-[130px] rounded-full object-cover mt-4 object-top"
        />

        <h3 className="text-center font-poppins text-[18px] font-semibold leading-none w-full mt-2">
          {doctor.name}
        </h3>

        <p className="text-center text-medium-gray font-poppins text-[14px] font-normal leading-none w-full mt-3">
          {doctor.title}
        </p>
      </div>

      <p className="text-center text-lightest-grey font-poppins text-[13px] font-semibold leading-none w-full mt-6">
        {doctor.reviews} {DOCTOR_CARD.REVIEW}
      </p>
    </div>
  );
};

export default DoctorCard;
