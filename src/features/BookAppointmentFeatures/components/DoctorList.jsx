import { useDoctorList } from "@src/context/DoctorListContext";
import DoctorCard from "@src/features/BookAppointmentFeatures/components/Doctorcard";
import DoctorProfile from "@src/features/BookAppointmentFeatures/components/DoctorProfile";

const DoctorList = () => {
  const { doctors, selectedDoctor, setSelectedDoctor } = useDoctorList();

  return (
    <div className="flex flex-col items-center px-4">
      {selectedDoctor && (
        <div className="mb-10 w-full max-w-4xl">
          <DoctorProfile doctor={selectedDoctor} isSelected={true} />
        </div>
      )}

      <div className="w-full">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-1">
          {doctors.map((doc) => (
            <div key={doc.id} className="w-full">
              <DoctorCard
                doctor={doc}
                onClick={() => setSelectedDoctor(doc)}
                isSelected={selectedDoctor?.id === doc.id}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorList;
