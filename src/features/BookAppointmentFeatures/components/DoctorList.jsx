import { useState, useEffect } from "react";
import DoctorCard from "@src/features/BookAppointmentFeatures/components/Doctorcard";
import DoctorProfile from "@src/features/BookAppointmentFeatures/components/DoctorProfile";

import vivian from "@src/assets/jpg/Vivian.jpg";
import richard from "@src/assets/jpg/Richard.jpg";
import steven from "@src/assets/jpg/steven.jpg";
import ellen from "@src/assets/jpg/ellen.jpg";
import annah from "@src/assets/jpg/Annah.jpg";
import phil from "@src/assets/jpg/Phil.jpg";

const doctors = [
  {
    id: 1,
    name: "Dr. Vivian Monrooe",
    title: "Pediatric Surgeon",
    role: "Surgeon",
    image: vivian,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 2,
    name: "Dr. Richard Brook",
    title: "Gastroenterlogist",
    role: "Gastroenterlogist",
    image: richard,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 3,
    name: "Dr. Ellen May",
    title: "Neurology",
    role: "Neurology",
    image: ellen,
    rating: 3.0,
    reviews: 120,
  },
  {
    id: 4,
    name: "Dr. Steven Kute",
    title: "Dentician",
    role: "Dentician",
    image: steven,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 5,
    name: "Dr. Philimon Youn",
    title: "Surgeon",
    role: "Surgeon",
    image: phil,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 6,
    name: "Dr. Annah Ray",
    title: "Dentician",
    role: "Dentician",
    image: annah,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 7,
    name: "Dr. Steven Kute",
    title: "Dentician",
    role: "Dentician",
    image: steven,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 8,
    name: "Dr. Philimon Youn",
    title: "Surgeon",
    role: "Surgeon",
    image: phil,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 9,
    name: "Dr. Annah Ray",
    title: "Dentician",
    role: "Dentician",
    image: annah,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 10,
    name: "Dr. Steven Kute",
    title: "Dentician",
    role: "Dentician",
    image: steven,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 11,
    name: "Dr. Philimon Youn",
    title: "Surgeon",
    role: "Surgeon",
    image: phil,
    rating: 5.0,
    reviews: 120,
  },
  {
    id: 12,
    name: "Dr. Annah Ray",
    title: "Dentician",
    role: "Dentician",
    image: annah,
    rating: 5.0,
    reviews: 120,
  },
];

const DoctorList = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    setSelectedDoctor(doctors[0]);
  }, []);

  return (
    <div className="flex flex-col items-center px-4">
      {selectedDoctor && (
        <div className="mb-10 w-full max-w-4xl">
          <DoctorProfile doctor={selectedDoctor} />
        </div>
      )}

      <div className="w-full">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1  gap-0 ">
          {doctors.map((doc) => (
            <div key={doc.id} className="w-full">
              <DoctorCard doctor={doc} onClick={() => setSelectedDoctor(doc)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorList;
