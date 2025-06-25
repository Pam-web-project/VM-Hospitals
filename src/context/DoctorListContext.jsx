import { createContext, useContext, useState } from "react";

import vivian from "@src/assets/jpg/Vivian.jpg";
import richard from "@src/assets/jpg/Richard.jpg";
import steven from "@src/assets/jpg/steven.jpg";
import ellen from "@src/assets/jpg/ellen.jpg";
import annah from "@src/assets/jpg/Annah.jpg";
import phil from "@src/assets/jpg/Phil.jpg";
import doctor2 from "@src/assets/jpg/Doctor2.jpg";
import doctor4 from "@src/assets/jpg/fdoctor4.jpg";
import doctor5 from "@src/assets/jpg/fdoctor5.jpg";
import doctor3 from "@src/assets/jpg/mdoctor3.jpg";
import doctor6 from "@src/assets/jpg/mdoctor4.jpg";
import Amelia from "@src/assets/jpg/amelia.jpg";

export const DoctorListContext = createContext();

const doctors = [
  {
    id: 1,
    name: "Dr. Vivian Monrooe",
    title: "Pediatric Surgeon",
    role: "Surgeon",
    image: vivian,
    rating: 5.0,
    reviews: 150,
    gender: "Female",
    bookingPrice: 500,
    qualification: "MBBS, MS (Pediatrics)",
    experience: 12,
    behaviour: "Very friendly and patient with children",
    availability: "Mon-Fri, 9 AM - 1 PM",
  },
  {
    id: 2,
    name: "Dr. Richard Brook",
    title: "Gastroenterlogist",
    role: "Gastroenterlogist",
    image: richard,
    rating: 4.8,
    reviews: 220,
    gender: "Male",
    bookingPrice: 700,
    qualification: "MBBS, MD (Gastroenterology)",
    experience: 15,
    behaviour: "Professional and listens carefully",
    availability: "Mon-Sat, 10 AM - 2 PM",
  },
  {
    id: 3,
    name: "Dr. Ellen May",
    title: "Neurology",
    role: "Neurology",
    image: ellen,
    rating: 4.4,
    reviews: 120,
    gender: "Female",
    bookingPrice: 650,
    qualification: "MBBS, DM (Neurology)",
    experience: 10,
    behaviour: "Calm, detailed, and reassuring",
    availability: "Tue-Fri, 11 AM - 3 PM",
  },
  {
    id: 4,
    name: "Dr. Steven Kute",
    title: "Dentician",
    role: "Dentician",
    image: steven,
    rating: 4.6,
    reviews: 127,
    gender: "Male",
    bookingPrice: 300,
    qualification: "BDS, MDS (Oral Surgery)",
    experience: 8,
    behaviour: "Efficient and polite",
    availability: "Mon-Sat, 9 AM - 12 PM",
  },
  {
    id: 5,
    name: "Dr. Philimon Youn",
    title: "Surgeon",
    role: "Surgeon",
    image: phil,
    rating: 5.0,
    reviews: 220,
    gender: "Male",
    bookingPrice: 900,
    qualification: "MBBS, MS (General Surgery)",
    experience: 18,
    behaviour: "Highly skilled and confident",
    availability: "Mon-Fri, 10 AM - 4 PM",
  },
  {
    id: 6,
    name: "Dr. Annah Ray",
    title: "Dentician",
    role: "Dentician",
    image: annah,
    rating: 4.7,
    reviews: 120,
    gender: "Female",
    bookingPrice: 400,
    qualification: "BDS, MDS (Conservative Dentistry)",
    experience: 9,
    behaviour: "Gentle and explains procedures clearly",
    availability: "Mon-Sat, 1 PM - 4 PM",
  },
  {
    id: 7,
    name: "Dr. Naomi Watson",
    title: "Dentician",
    role: "Dentician",
    image: doctor4,
    rating: 5.0,
    reviews: 325,
    gender: "Female",
    bookingPrice: 550,
    qualification: "BDS, MDS (Orthodontics)",
    experience: 14,
    behaviour: "Highly knowledgeable and courteous",
    availability: "Mon-Fri, 11 AM - 3 PM",
  },
  {
    id: 8,
    name: "Dr. Sonia Youn",
    title: "Surgeon",
    role: "Surgeon",
    image: doctor5,
    rating: 5.0,
    reviews: 170,
    gender: "Female",
    bookingPrice: 850,
    qualification: "MBBS, MS (Surgery)",
    experience: 16,
    behaviour: "Very experienced and focused",
    availability: "Mon-Sat, 9 AM - 1 PM",
  },
  {
    id: 9,
    name: "Dr. Allina Reddy",
    title: "Dentician",
    role: "Dentician",
    image: doctor2,
    rating: 5.0,
    reviews: 120,
    gender: "Female",
    bookingPrice: 450,
    qualification: "BDS, MDS (Periodontics)",
    experience: 11,
    behaviour: "Patient and skilled",
    availability: "Tue-Sat, 10 AM - 2 PM",
  },
  {
    id: 10,
    name: "Dr. John Smith",
    title: "Dentician",
    role: "Dentician",
    image: doctor3,
    rating: 5.0,
    reviews: 156,
    gender: "Male",
    bookingPrice: 350,
    qualification: "BDS",
    experience: 7,
    behaviour: "Kind and efficient",
    availability: "Mon-Fri, 9 AM - 12 PM",
  },
  {
    id: 11,
    name: "Dr. James Willson",
    title: "Surgeon",
    role: "Surgeon",
    image: doctor6,
    rating: 5.0,
    reviews: 120,
    gender: "Male",
    bookingPrice: 950,
    qualification: "MBBS, MS (Cardiothoracic Surgery)",
    experience: 20,
    behaviour: "Highly disciplined and focused",
    availability: "Mon-Thu, 10 AM - 3 PM",
  },
  {
    id: 12,
    name: "Dr. Amelia White",
    title: "Dentician",
    role: "Dentician",
    image: Amelia,
    rating: 5.0,
    reviews: 167,
    gender: "Female",
    bookingPrice: 500,
    qualification: "BDS, MDS (Pediatric Dentistry)",
    experience: 13,
    behaviour: "Very calm and great with kids",
    availability: "Mon-Sat, 10 AM - 1 PM",
  },
];

export const DoctorListProvider = ({ children }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]);
  return (
    <DoctorListContext.Provider
      value={{ doctors, selectedDoctor, setSelectedDoctor }}
    >
      {children}
    </DoctorListContext.Provider>
  );
};

export const useDoctorList = () => {
  return useContext(DoctorListContext);
};
