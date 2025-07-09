import React, { useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import AsyncSelect from "react-select/async";
import * as Yup from "yup";

import Search from "@src/assets/pngs/Search.png";
import { FORM_PAGE } from "@src/features/HomePageFeatures/constants/constants";
import { useDoctorList } from "@src/context/DoctorListContext";
import DoctorUnavailableModal from "@src/features/HomePageFeatures/components/HeroSection/Components/DoctorUnavailableModal";
import { useRef } from "react";

const isDoctorAvailableNow = (availability, current = new Date()) => {
  if (!availability) return false;
  const [dayRange, timeRange] = availability.split(",");
  if (!dayRange || !timeRange) return false;

  const [startDay, endDay] = dayRange.trim().split("-");
  const [startTime, endTime] = timeRange.trim().split(" - ");
  const currentDay = current.getDay();
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  const parseTime = (time) => {
    const [hms, meridian] = time.trim().split(" ");
    let [hr, min = "0"] = hms.split(":");
    hr = parseInt(hr);
    if (meridian === "PM" && hr !== 12) hr += 12;
    if (meridian === "AM" && hr === 12) hr = 0;
    return hr * 60 + parseInt(min);
  };

  const fromDay = dayMap[startDay];
  const toDay = dayMap[endDay];
  const isWithinDay =
    fromDay <= toDay
      ? currentDay >= fromDay && currentDay <= toDay
      : currentDay >= fromDay || currentDay <= toDay;

  const nowMinutes = current.getHours() * 60 + current.getMinutes();
  const startMinutes = parseTime(startTime);
  const endMinutes = parseTime(endTime);

  return isWithinDay && nowMinutes >= startMinutes && nowMinutes <= endMinutes;
};

const Form = () => {
  const modalRef = useRef(null);
  const navigate = useNavigate();
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const { allDoctors, setSelectedDoctor } = useDoctorList();
  const resetBothFields = () => {
    formik.setFieldValue("doctor", "");
    formik.setFieldValue("speciality", "");
  };
  const formik = useFormik({
    initialValues: {
      doctor: "",
      speciality: "",
    },
    validationSchema: Yup.object({
      doctor: Yup.string()
        .required("Doctor name is required")
        .min(2, "Must be at least 2 characters")
        .matches(/^[A-Za-z\W\s]+$/, "Only letters are allowed"),
      speciality: Yup.string()
        .required("Specialty is required")
        .min(2, "Must be at least 2 characters"),
    }),
    onSubmit: (values, { resetForm }) => {
      const match = allDoctors.find((doc) => {
        const nameMatch =
          doc.name.toLowerCase() === values.doctor.toLowerCase().trim();
        const specMatch =
          doc.role.toLowerCase() === values.speciality.toLowerCase().trim();
        const availableMatch =
          !showAvailableOnly || isDoctorAvailableNow(doc.availability);
        return nameMatch && specMatch && availableMatch;
      });

      if (match) {
        setSelectedDoctor(match);
        navigate("/bookingappointment", { state: { id: match.id } });
      } else {
        if (modalRef.current) {
          modalRef.current.showModal();
        }
      }

      resetForm();
      setShowAvailableOnly(false);
    },
  });

  const fetchDoctors = async (input) => {
    const selectedSpeciality = formik.values.speciality.toLowerCase();

    return allDoctors
      .filter((doc) => {
        const matchesName = doc.name
          .toLowerCase()
          .includes(input.toLowerCase());
        const matchesSpeciality = selectedSpeciality
          ? doc.role.toLowerCase() === selectedSpeciality
          : true;

        return matchesName && matchesSpeciality;
      })
      .map((doc) => ({
        label: doc.name,
        value: doc.name,
      }));
  };

  const fetchSpecialties = async (input) => {
    const selectedDoctor = formik.values.doctor.toLowerCase();

    let roles = allDoctors;

    if (selectedDoctor) {
      roles = allDoctors.filter((d) => d.name.toLowerCase() === selectedDoctor);
    }

    const uniqueRoles = Array.from(new Set(roles.map((d) => d.role)));

    return uniqueRoles
      .filter((role) => role.toLowerCase().includes(input.toLowerCase()))
      .map((role) => ({ label: role, value: role }));
  };

  return (
    <div className="rounded-2xl flex flex-col mt-4 p-4 shadow-2xl w-full bg-white/70">
      <div className="px-2 sm:px-4 flex justify-start">
        <p className="text-md font-medium mb-2 text-gray-700">
          {FORM_PAGE.FORM_TITLE}
        </p>
      </div>

      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-4 md:flex-row md:items-start md:justify-center"
      >
        <div
          onDoubleClick={resetBothFields}
          className="flex flex-col w-full md:w-1/4"
        >
          <AsyncSelect
            key={formik.values.speciality}
            classNamePrefix="tw-select"
            className="rounded-xl bg-[#f3f3f3]"
            cacheOptions
            loadOptions={fetchDoctors}
            defaultOptions
            menuPortalTarget={
              typeof window !== "undefined" ? document.body : null
            }
            onChange={(opt) => formik.setFieldValue("doctor", opt?.value || "")}
            onBlur={() => formik.setFieldTouched("doctor", true)}
            value={
              formik.values.doctor
                ? { label: formik.values.doctor, value: formik.values.doctor }
                : null
            }
            placeholder="Select Doctor"
            styles={{ menuPortal: (base) => ({ ...base, zIndex: 1000 }) }}
          />

          {formik.touched.doctor && formik.errors.doctor && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.doctor}
            </div>
          )}
        </div>

        <div
          onDoubleClick={resetBothFields}
          className="flex flex-col w-full md:w-1/4"
        >
          <AsyncSelect
            key={formik.values.doctor}
            classNamePrefix="tw-select"
            className="rounded-xl bg-[#f3f3f3]"
            cacheOptions
            loadOptions={fetchSpecialties}
            defaultOptions
            menuPortalTarget={
              typeof window !== "undefined" ? document.body : null
            }
            onChange={(opt) => {
              formik.setFieldValue("speciality", opt?.value || "");
              formik.setFieldTouched("speciality", true);
            }}
            onBlur={() => formik.setFieldTouched("speciality", true)}
            value={
              formik.values.speciality
                ? {
                    label: formik.values.speciality,
                    value: formik.values.speciality,
                  }
                : null
            }
            placeholder="Specialty"
            styles={{ menuPortal: (base) => ({ ...base, zIndex: 1000 }) }}
          />

          {formik.touched.speciality && formik.errors.speciality && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.speciality}
            </div>
          )}
        </div>

        <div className="flex items-center self-center">
          <label className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              {FORM_PAGE.AVAILABILITY_LABEL}
            </span>
            <input
              type="checkbox"
              className="sr-only peer"
              checked={showAvailableOnly}
              onChange={(e) => setShowAvailableOnly(e.target.checked)}
            />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-[#812DA4] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full cursor-pointer" />
          </label>
        </div>

        <div className="w-full md:w-auto md:ml-4">
          <button
            type="submit"
            className="bg-[#812DA4] py-2 px-4 text-white rounded-2xl w-full inline-flex justify-center items-center gap-2 hover:scale-104 transition duration-600 ease-in-out cursor-pointer"
          >
            <img src={Search} className="w-4 h-4" alt="Search" />
            <span>{FORM_PAGE.SEARCH_TEXT}</span>
          </button>
        </div>
      </form>
      <DoctorUnavailableModal ref={modalRef} />
    </div>
  );
};

export default Form;
