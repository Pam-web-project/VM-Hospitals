import React from "react";
import { useFormik } from "formik";
import Search from "@src/assets/png/Search.png";
import { FORM_PAGE } from "@src/features/HomePageFeatures/Constants/constants";

import * as Yup from "yup";

const Form = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      speciality: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Doctor name is required")
        .min(2, "Must be at least 2 characters"),
      speciality: Yup.string()
        .required("Speciality is required")
        .min(2, "Must be at least 2 characters"),
    }),
    onSubmit: (values) => {
      console.log("Search with:", values);
    },
  });

  return (
    <>
      <div className="rounded-2xl flex flex-col mt-4 p-4 shadow-2xl lg:ml-6 pb-auto sm:px-6 px-4 w-full bg-white/70">
        <div className="px-2 sm:px-4 flex justify-start">
          <p className="text-md font-medium mb-2 text-gray-700">
            {FORM_PAGE.FORM_TITLE}
          </p>
        </div>

        <form
          onSubmit={formik.handleSubmit}
          className="flex flex-col gap-4 w-full md:flex-row md:items-start md:justify-center lg:items-start md:gap-4 lg:gap-6"
        >
          <div className="flex flex-col w-full md:w-1/4">
            <input
              id="name"
              name="name"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              placeholder={FORM_PAGE.NAME_PLACE}
              className="p-2 rounded-xl w-full bg-[#f3f3f3] text-[#5b5b5be3]"
            />
            <div className="text-red-500 text-sm mt-1">
              {formik.touched.name && formik.errors.name
                ? formik.errors.name
                : ""}
            </div>
          </div>

          <div className="flex flex-col w-full md:w-1/4">
            <input
              id="speciality"
              name="speciality"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.speciality}
              placeholder={FORM_PAGE.SPECIALTY_PLACEHOLDER}
              className="p-2 rounded-xl w-full bg-[#f3f3f3] text-[#5b5b5be3]"
            />
            <div className="text-red-500 text-sm mt-1">
              {formik.touched.speciality && formik.errors.speciality
                ? formik.errors.speciality
                : ""}
            </div>
          </div>

          <div className="flex items-center justify-start w-full md:w-auto">
            <label className="flex items-center gap-2">
              <span className="text-sm text-gray-500">
                {FORM_PAGE.AVAILABILITY_LABEL}
              </span>
              <input type="checkbox" className="sr-only peer" />
              <div
                className="relative w-11 h-6 bg-gray-200 rounded-full 
        peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#812DA4] 
        dark:peer-focus:ring-[#812DA4] dark:bg-gray-700 
        peer-checked:after:translate-x-full peer-checked:after:border-white 
        after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
        after:bg-white after:border-gray-300 after:border after:rounded-full 
        after:h-5 after:w-5 after:transition-all 
        dark:border-gray-600 peer-checked:bg-[#812DA4] 
        dark:peer-checked:bg-[#812DA4]"
              ></div>
            </label>
          </div>

          <div className="w-full md:w-auto md:ml-4">
            <button
              type="submit"
              className="bg-[#812DA4] py-2 px-4 text-white rounded-2xl w-full md:w-auto inline-flex cursor-pointer justify-center items-center gap-2"
            >
              <img src={Search} className="w-4 h-4" alt="Search" />
              <span>{FORM_PAGE.SEARCH_TEXT}</span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Form;
