import { useEffect, useRef, useState } from "react";
import { useDoctorList } from "@src/context/DoctorListContext";
import DoctorCard from "@src/features/BookAppointmentFeatures/components/Doctorcard";
import DoctorProfile from "@src/features/BookAppointmentFeatures/components/DoctorProfile";
import { DOCTOR_LIST } from "@src/features/BookAppointmentFeatures/constants/constants";

const DoctorList = ({ doctors }) => {
  const { selectedDoctor, setSelectedDoctor } = useDoctorList();

  const doctorsPerPage = 12;
  const scrollStep = 3;
  const [startIndex, setStartIndex] = useState(doctorsPerPage);
  const [isLoading, setIsLoading] = useState(false);

  const profileRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const visibleDoctors = doctors.slice(0, startIndex);

  const handleScroll = async () => {
    const container = scrollContainerRef.current;
    if (!container || isLoading) return;

    const nearBottom =
      container.scrollTop + container.clientHeight >=
      container.scrollHeight - 100;

    if (nearBottom && startIndex < doctors.length) {
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 1000)); // simulate loading
      setStartIndex((prev) => Math.min(prev + scrollStep, doctors.length));
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll, { passive: true });
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [startIndex, isLoading, doctors.length]);

  useEffect(() => {
    if (selectedDoctor && profileRef.current) {
      const offset = 100;
      const top =
        profileRef.current.getBoundingClientRect().top +
        window.scrollY -
        offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, [selectedDoctor]);

  return (
    <div className="flex flex-col items-center w-full h-full">
      {selectedDoctor && (
        <div ref={profileRef} className="w-full max-w-4xl mb-4">
          <DoctorProfile
            doctor={selectedDoctor}
            onClose={() => setSelectedDoctor(null)}
          />
        </div>
      )}

      {/* Scrollable container */}
      <div
        ref={scrollContainerRef}
        className="w-full max-h-[80vh] overflow-y-auto pr-2"
      >
        {visibleDoctors.length === 0 ? (
          <p className="text-center text-gray-500 font-medium mt-10">
            {DOCTOR_LIST.NO_OPTION_FOUND}
          </p>
        ) : (
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2 pb-6">
            {visibleDoctors.map((doc) => (
              <div key={doc.id} onClick={() => setSelectedDoctor(doc)}>
                <DoctorCard doctor={doc} />
              </div>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="text-center text-secondary-purple font-semibold my-3 animate-pulse">
            {DOCTOR_LIST.LOADING_MORE}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
