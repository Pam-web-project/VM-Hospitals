import { useEffect, useRef, useState } from "react";
import { useDoctorList } from "@src/context/DoctorListContext";
import DoctorCard from "@src/features/BookAppointmentFeatures/components/Doctorcard";
import DoctorProfile from "@src/features/BookAppointmentFeatures/components/DoctorProfile";
import { DOCTOR_LIST } from "@src/features/BookAppointmentFeatures/constants/constants";

const DoctorList = ({ doctors }) => {
  const { selectedDoctor } = useDoctorList();

  const doctorsPerPage = 12;
  const scrollStep = 3;
  const [startIndex, setStartIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const profileRef = useRef(null);
  const lastScrollTop = useRef(0);

  const visibleDoctors = doctors.slice(
    startIndex,
    Math.min(startIndex + doctorsPerPage, doctors.length)
  );

  const handleScroll = async () => {
    if (isLoading) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollDown = scrollTop > lastScrollTop.current;
    const scrollUp = scrollTop < lastScrollTop.current;
    const bottomReached =
      window.innerHeight + scrollTop >=
      document.documentElement.scrollHeight - 100;
    const topReached = scrollTop <= 100;

    if (
      scrollDown &&
      bottomReached &&
      startIndex + doctorsPerPage < doctors.length
    ) {
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 1200));
      setStartIndex((prev) =>
        Math.min(prev + scrollStep, doctors.length - doctorsPerPage)
      );
      setIsLoading(false);
    }

    if (scrollUp && topReached && startIndex > 0) {
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 700));
      setStartIndex((prev) => Math.max(prev - scrollStep, 0));
      setIsLoading(false);
    }

    lastScrollTop.current = scrollTop;
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [startIndex, isLoading]);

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
    <div className="flex flex-col items-center">
      {selectedDoctor && (
        <div ref={profileRef} className="mb-10 w-full max-w-4xl">
          <DoctorProfile
            doctor={selectedDoctor}
            onClose={() => setSelectedDoctor(null)}
            isSelected
          />
        </div>
      )}

      <div className="w-full">
        {doctors.length === 0 ? (
          <p className="text-center text-gray-500 font-medium mt-10">
            {DOCTOR_LIST.NO_OPTION_FOUND}
          </p>
        ) : (
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-1">
            {visibleDoctors.map((doc) => (
              <div key={doc.id} className="w-full">
                <DoctorCard doctor={doc} />
              </div>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="mt-6 text-purple-600 font-semibold animate-pulse">
            {DOCTOR_LIST.LOADING_MORE}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
