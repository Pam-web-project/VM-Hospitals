import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

import physioImg from "@src/assets/jpg/physiotherapy.jpg";
import bloodImg from "@src/assets/jpg/bloodbank.jpg";
import pharmacyImg from "@src/assets/jpg/pharmacy.jpg";
import labImg from "@src/assets/jpg/laboratory.jpg";
import radiologyImg from "@src/assets/jpg/radiology1.jpg";
import emergencyImg from "@src/assets/jpg/emergency.jpg";
import surgicalImg from "@src/assets/jpg/Cardiology.jpg";
import homeImg from "@src/assets/jpg/homehealth.jpg";
import { serviceProcedures } from "@src/features/HomePageFeatures/constants/constants.js";

const serviceData = {
  Physiotherapy: {
    img: physioImg,
    title: "Physiotherapy",
    doctors: [
      {
        name: "Dr. A. Kumar",
        title: "Senior Physiotherapist",
        exp: "12+ yrs exp in neuro & ortho therapy",
      },
      {
        name: "Dr. Neha Verma",
        title: "Rehab Specialist",
        exp: "Mobility enhancement & sports injuries",
      },
    ],
  },
  "Blood Bank": {
    img: bloodImg,
    title: "Blood Bank",
    doctors: [
      {
        name: "Dr. B. Mehta",
        title: "Pathologist",
        exp: "Expert in hematology & cross-matching",
      },
      {
        name: "Dr. Rakesh Yadav",
        title: "Lab Director",
        exp: "20+ yrs in blood safety and quality control",
      },
    ],
  },
  Pharmacy: {
    img: pharmacyImg,
    title: "Pharmacy",
    doctors: [
      {
        name: "Dr. Preeti Singh",
        title: "Chief Pharmacist",
        exp: "Managed inventory & safety for 10+ yrs",
      },
      {
        name: "Mr. Manoj Patel",
        title: "Inventory Head",
        exp: "Expert in logistics and supply chain",
      },
    ],
  },
  Laboratory: {
    img: labImg,
    title: "Laboratory",
    doctors: [
      {
        name: "Dr. Ayesha Khan",
        title: "Pathologist",
        exp: "Specialist in clinical diagnostics & cytology",
      },
      {
        name: "Dr. D. Rao",
        title: "Microbiologist",
        exp: "Infection detection & resistance control",
      },
    ],
  },
  Radiology: {
    img: radiologyImg,
    title: "Radiology",
    doctors: [
      {
        name: "Dr. Rajesh Iyer",
        title: "Radiologist",
        exp: "Expert in neuro & abdominal imaging",
      },
      {
        name: "Dr. M. Sharma",
        title: "Imaging Specialist",
        exp: "Fetal and cardiac scan specialist",
      },
    ],
  },
  "Emergency": {
    img: emergencyImg,
    title: "Emergency Care",
    doctors: [
      {
        name: "Dr. Shalini Rao",
        title: "ER Specialist",
        exp: "Handled over 2000+ emergency cases",
      },
      {
        name: "Dr. Thomas Varghese",
        title: "Emergency Surgeon",
        exp: "Surgical lead in trauma and critical care",
      },
    ],
  },
  "Surgical Unit": {
    img: surgicalImg,
    title: "Surgical Unit (Cardiology)",
    doctors: [
      {
        name: "Dr. P. Desai",
        title: "Chief Surgeon",
        exp: "25+ yrs in cardiothoracic surgery",
      },
      {
        name: "Dr. Anjali Gupta",
        title: "Assistant Surgeon",
        exp: "Post-op care and patient counseling",
      },
    ],
  },
  "Healthcare": {
    img: homeImg,
    title: "Home Healthcare",
    doctors: [
      {
        name: "Dr. Nikhil Rao",
        title: "Home Care Physician",
        exp: "Expert in chronic & geriatric care",
      },
      {
        name: "Nurse Anita Kumari",
        title: "Lead Nurse",
        exp: "10+ years in home-based critical care",
      },
    ],
  },
};

const Readmore_Ourservices = () => {
  const { serviceName } = useParams();
  const decodedService = decodeURIComponent(serviceName);
  const data = serviceData[decodedService];
  const procedure = serviceProcedures[decodedService];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  if (!data || !procedure) {
    return (
      <div className=" p-10 text-center text-dark-red font-bold font-poppins">
        Service Not Found!
      </div>
    );
  }

  return (
    <div className="section-offset md:pt-[20px] w-full flex justify-center bg-white pb-20 font-poppins">
      <div className="w-[90%] md:w-[85%] lg:w-[80%] flex flex-col gap-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-primary-purple tracking-wide text-center p-2">
          {data.title}
        </h1>

        <section className="w-full h-[300px] md:h-[450px] rounded-xl overflow-hidden shadow">
          <img
            src={data.img}
            alt={decodedService}
            className="w-full h-full object-cover rounded-xl"
          />
        </section>

        <section className="w-full bg-light-purple p-6 rounded-xl shadow text-dark-gray">
          <h3 className="text-2xl font-semibold mb-4">Service Overview</h3>
          <p className="text-base leading-relaxed whitespace-pre-line">
            {procedure}
          </p>
        </section>

        <section className="w-full bg-[#F7F9FB] p-6 rounded-xl shadow text-dark-gray">
          <h3 className="text-2xl font-semibold mb-4 text-secondary-purple">
            Our Specialists
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.doctors.map((doc, index) => (
              <div
                key={index}
                className="bg-white p-4 border-l-4 border-primary-purple rounded-lg shadow-md hover:scale-[1.03] hover:shadow-lg transition-transform duration-500 ease-in-out rounded-b-2xl overflow-hidden group"
              >
                <p className="font-bold text-lg text-dark-gray">{doc.name}</p>
                <p className="text-sm text-gray-600">{doc.title}</p>
                <p className="text-xs mt-1 italic text-gray-500">{doc.exp}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Readmore_Ourservices;
