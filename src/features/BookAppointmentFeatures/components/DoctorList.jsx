import { useEffect, useRef } from "react";
import { useDoctorList } from "@src/context/DoctorListContext";
import DoctorCard from "@src/features/BookAppointmentFeatures/components/Doctorcard";
import DoctorProfile from "@src/features/BookAppointmentFeatures/components/DoctorProfile";

const DoctorList = () => {
  const {
    doctors,
    selectedDoctor,
    setSelectedDoctor,
    currentPage,
    setCurrentPage,
    totalPages,
  } = useDoctorList();

  const profileRef = useRef(null);

  useEffect(() => {
    if (selectedDoctor && profileRef.current) {
      const offset = 100;
      const top =
        profileRef.current.getBoundingClientRect().top +
        window.scrollY -
        offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  }, [selectedDoctor]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);

  return (
    <div className="flex flex-col items-center px-4">
      {selectedDoctor && (
        <div ref={profileRef} className="mb-10 w-full max-w-4xl">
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

        <div className="mt-6 flex justify-center items-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 border rounded-md font-semibold ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400"
                : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx + 1}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-2 rounded-md font-medium ${
                currentPage === idx + 1
                  ? "bg-secondary-purple text-white"
                  : "bg-lightest-purple text-black hover:bg-purple-100"
              }`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className={`px-4 py-2 border rounded-md font-semibold ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400"
                : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorList;
