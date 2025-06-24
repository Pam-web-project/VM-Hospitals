import { useFormik } from "formik";
import { FaSearch } from "react-icons/fa";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import DoctorProfile from "@src/features/BookAppointmentFeatures/components/DoctorProfile";
import DoctorList from "@src/features/BookAppointmentFeatures/components/DoctorList";

import {
  SEARCH_DOCTOR_TEXT,
  DROPDOWN_OPTIONS,
  SPECIALITIES,
  INITIAL_FILTERS,
  INITIAL_SEARCH_FORM_VALUES,
  GENDERS,
  SEARCH_DOCTOR_FIELDS,
} from "@src/features/BookAppointmentFeatures/constants/constants";
import { searchDoctorSchema } from "@src/features/BookAppointmentFeatures/schema/searchDoctorSchema";
import { useState } from "react";

const SearchDoctor = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isSpecialitiesOpen, setIsSpecialitiesOpen] = useState(true);

  const toggleSpecialities = () => setIsSpecialitiesOpen(!isSpecialitiesOpen);

  const formik = useFormik({
    initialValues: INITIAL_SEARCH_FORM_VALUES,
    validationSchema: searchDoctorSchema,
    onSubmit: (values) => {
      console.log("Filtered Values:", values);
    },
  });

  return (
    <main className="flex flex-col md:flex-row max-w-7xl mx-auto  px-4 py-8 ">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full md:w-[28%] space-y-6 text-secondary-purple border -
         border-border-gray border-b-0 border-l-0 bg-white "
      >
        <div className="border-b border-border-gray py-6 ">
          <label
            htmlFor={SEARCH_DOCTOR_FIELDS.SEARCH}
            className="block text-lg font-semibold text-black mb-2"
          >
            {SEARCH_DOCTOR_TEXT.SEARCH_LABEL}
          </label>
          <div className="flex items-center border-border-gray h-10  lg:w-64 md:w-44 rounded">
            <input
              id={SEARCH_DOCTOR_FIELDS.SEARCH}
              name={SEARCH_DOCTOR_FIELDS.SEARCH}
              type="text"
              placeholder={SEARCH_DOCTOR_TEXT.SEARCH_PLACEHOLDER}
              className={`p-2 h-full w-full text-sm px-6 rounded-l border ${
                formik.touched.SEARCH && formik.errors.SEARCH
                  ? "border-danger"
                  : "border-secondary-purple"
              } bg-input-bgColor placeholder-light-gray
               focus:outline-secondary-purple`}
              value={formik.values.SEARCH}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <button
              type="submit"
              className="bg-secondary-purple
               text-white px-3 h-full flex items-center justify-center"
            >
              <FaSearch />
            </button>
          </div>
          {formik.touched.SEARCH && formik.errors.SEARCH && (
            <p className="text-danger text-xs mt-1">{formik.errors.SEARCH}</p>
          )}
        </div>

        <div className="space-y-6 lg:w-64 md:w-44">
          {[
            {
              label: SEARCH_DOCTOR_TEXT.HOSPITAL_LABEL,
              id: SEARCH_DOCTOR_FIELDS.HOSPITAL,
              options: DROPDOWN_OPTIONS.HOSPITALS,
            },
            {
              label: SEARCH_DOCTOR_TEXT.COUNTRY_LABEL,
              id: SEARCH_DOCTOR_FIELDS.COUNTRY,
              options: DROPDOWN_OPTIONS.COUNTRIES,
            },
            {
              label: SEARCH_DOCTOR_TEXT.STATE_LABEL,
              id: SEARCH_DOCTOR_FIELDS.STATES,
              options: DROPDOWN_OPTIONS.STATES,
            },
          ].map(({ label, id, options }) => (
            <div key={id}>
              <label
                htmlFor={id}
                className="block text-md font-semibold text-black mb-2"
              >
                {label}
              </label>
              <div className="relative w-full">
                <select
                  id={id}
                  name={id}
                  value={formik.values[id]}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`p-2 h-10 w-full appearance-none px-6 pr-10 rounded border ${
                    formik.touched[id] && formik.errors[id]
                      ? "border-danger"
                      : "border-secondary-purple"
                  } bg-input-bgColor text-sm text-gray
                   focus:outline-secondary-purple`}
                >
                  <option value="">{label}</option>
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-purple">
                  <MdKeyboardArrowDown />
                </div>
              </div>
              {formik.touched[id] && formik.errors[id] && (
                <p className="text-danger text-xs mt-1">{formik.errors[id]}</p>
              )}
            </div>
          ))}
        </div>

        <div className=" lg:w-64 md:w-44">
          <div className="flex justify-between items-center mb-2">
            <label className="text-md font-semibold text-black">
              {SEARCH_DOCTOR_TEXT.FILTERS_LABEL} ({INITIAL_FILTERS.length})
            </label>
            <button
              type="button"
              className="text-red-600 font-semibold text-sm pr-2"
            >
              {SEARCH_DOCTOR_TEXT.CANCEL_BUTTON}
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {INITIAL_FILTERS.map((item) => (
              <span
                key={item}
                className="bg-input-bgColor border border-secondary-purple
                 text-secondary-purple px-4 py-2 rounded text-sm flex items-center gap-2"
              >
                <span className="font-semibold">{item}</span>
                <button
                  className="text-secondary-purple font-bold text-lg leading-none"
                  type="button"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="lg:w-64 md:w-44">
          <span className="block text-md font-semibold text-black mb-2">
            {SEARCH_DOCTOR_TEXT.GENDER_LABEL}
          </span>
          <div className="flex items-center space-x-6">
            {GENDERS.map((gender) => {
              const isChecked = formik.values.GENDERS === gender;
              return (
                <label
                  key={gender}
                  className="flex items-center space-x-2 h-10"
                >
                  <input
                    type="radio"
                    name={SEARCH_DOCTOR_FIELDS.GENDERS}
                    value={gender}
                    checked={isChecked}
                    onChange={formik.handleChange}
                    className="w-3 h-3 border border-secondary-purple rounded-full appearance-none accent-secondary-purple checked:appearance-auto checked:bg-secondary-purple checked:border-secondary-purple"
                  />
                  <span
                    className={`text-sm font-semibold ${
                      isChecked
                        ? "text-secondary-purple font-medium"
                        : "text-gray"
                    }`}
                  >
                    {gender}
                  </span>
                </label>
              );
            })}
          </div>
          {formik.touched.GENDERS && formik.errors.GENDERS && (
            <p className="text-danger text-xs mt-1">{formik.errors.GENDERS}</p>
          )}
        </div>

        <div className="lg:w-64 md:w-44">
          <label className="block text-sm font-semibold text-black mb-2">
            {SEARCH_DOCTOR_TEXT.SPECIALITIES_LABEL}
          </label>

          <div className="relative">
            <input
              type="text"
              placeholder={SEARCH_DOCTOR_TEXT.SPECIALITIES_LABEL}
              className="w-full px-3 py-2 text-sm border border-secondary-purple focus:outline-secondary-purple rounded-md mb-4 bg-input-bgColor placeholder-light-gray text-gray pr-10"
              readOnly
              onClick={toggleSpecialities}
            />
            {isSpecialitiesOpen ? (
              <MdKeyboardArrowUp
                className="absolute right-3 top-2.5 text-secondary-purple text-xl cursor-pointer"
                onClick={toggleSpecialities}
              />
            ) : (
              <MdKeyboardArrowDown
                className="absolute right-3 top-2.5 text-secondary-purple text-xl cursor-pointer"
                onClick={toggleSpecialities}
              />
            )}
          </div>

          {isSpecialitiesOpen && (
            <div className="bg-input-bgColor border relative border-secondary-purple rounded-md p-5 space-y-3 max-h-64 overflow-y-auto">
              {SPECIALITIES.map((speciality, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-sm text-gray-500"
                >
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="SPECIALITIES"
                      value={speciality}
                      checked={formik.values.SPECIALITIES.includes(speciality)}
                      onChange={formik.handleChange}
                      className="w-4 h-4 accent-secondary-purple border border-secondary-purple rounded-sm"
                    />

                    <span>{speciality}</span>
                  </label>
                </div>
              ))}

              <div className="text-end absolute right-5 w-28 bottom-4">
                <span className="text-secondary-purple underline font-semibold text-md cursor-pointer">
                  {SEARCH_DOCTOR_TEXT.LOAD_MORE}
                </span>
              </div>
            </div>
          )}

          {formik.touched.SPECIALITIES && formik.errors.SPECIALITIES && (
            <p className="text-danger text-xs mt-1">
              {formik.errors.SPECIALITIES}
            </p>
          )}
        </div>

        <div className="lg:w-64 md:w-44">
          <label
            htmlFor={SEARCH_DOCTOR_FIELDS.EXPERIENCE}
            className="block mb-1 font-semibold text-sm"
          >
            <span className="text-black">
              {" "}
              {SEARCH_DOCTOR_TEXT.EXPERIENCE_FIRST_LABEL}
            </span>{" "}
            {SEARCH_DOCTOR_TEXT.EXPERIENCE_LABEL(formik.values.EXPERIENCE)}
          </label>
          <input
            id={SEARCH_DOCTOR_FIELDS.EXPERIENCE}
            name={SEARCH_DOCTOR_FIELDS.EXPERIENCE}
            type="range"
            className="accent-secondary-purple w-full"
            min="0"
            max="30"
            value={formik.values.EXPERIENCE}
            onChange={formik.handleChange}
          />
        </div>

        <div className="flex justify-center items-end">
          <button
            type="submit"
            className="w-40 p-3 bg-secondary-purple text-white text-sm font-semibold rounded hover:bg-[var(color-primary-purple)]"
          >
            {SEARCH_DOCTOR_TEXT.SHOW_DOCTORS_BUTTON}
          </button>
        </div>
      </form>

      <section className="w-full md:w-[72%]  border-t  border-secondary-gray">
        <div className="min-h-screen bg-white flex flex-col items-center px-0 pt-4 ">
          <div className="max-w-[900px] w-full mx-auto">
            {selectedDoctor && (
              <div className="mb-6">
                <DoctorProfile
                  doctor={selectedDoctor}
                  onClose={() => setSelectedDoctor(null)}
                />
              </div>
            )}

            <DoctorList onSelectDoctor={setSelectedDoctor} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default SearchDoctor;
