import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { State } from "country-state-city";
import FormSelect from "@src/components/common/Selectfield";
import FormSelectCheckbox from "@src/features/BookAppointmentFeatures/components/FormSelectCheckbox";
import DoctorList from "@src/features/BookAppointmentFeatures/components/DoctorList";

import {
  SEARCH_DOCTOR_TEXT,
  INITIAL_SEARCH_FORM_VALUES,
  GENDERS,
  SEARCH_DOCTOR_FIELDS,
  FILTER_DROPDOWNS,
} from "@src/features/BookAppointmentFeatures/constants/constants";

import { searchDoctorSchema } from "@src/features/BookAppointmentFeatures/schema/searchDoctorSchema";
import { useDoctorList } from "@src/context/DoctorListContext";
import DoctorNameSearch from "@src/features/BookAppointmentFeatures/components/DoctorNameSearch";
import Button from "@src/components/common/Button";

const SearchDoctor = () => {
  const [stateOptions, setStateOptions] = useState([]);
  const [filteredSpecialities, setFilteredSpecialities] = useState([]);

  const {
    allDoctor,
    doctors,
    filteredDoctors,
    setFilteredDoctors,
    setSelectedDoctor,
    hasSearched,
    setHasSearched,
    resetDoctorSelection,
  } = useDoctorList();

  useEffect(() => {
    const uniqueRoles = Array.from(
      new Set(allDoctor.map((doctor) => doctor.role))
    );

    const formattedRoles = uniqueRoles.map((role) => ({
      label: role,
      value: role,
      id: role,
    }));

    setFilteredSpecialities((prev) => {
      const isSame = JSON.stringify(prev) === JSON.stringify(formattedRoles);
      return isSame ? prev : formattedRoles;
    });
  }, [allDoctor]);

  const formik = useFormik({
    initialValues: INITIAL_SEARCH_FORM_VALUES,
    validationSchema: searchDoctorSchema,
    onSubmit: (values) => {
      const results = allDoctor.filter((doc) => {
        const matchCountry =
          !values.COUNTRY || doc.countryCode === values.COUNTRY;
        const matchGender = !values.GENDERS || doc.gender === values.GENDERS;
        const matchspecialties =
          values.SPECIALITIES.length === 0 ||
          values.SPECIALITIES.includes(doc.role);
        const matchExperience =
          !values.EXPERIENCE || doc.experience >= values.EXPERIENCE;

        return (
          matchCountry && matchGender && matchspecialties && matchExperience
        );
      });

      setFilteredDoctors(results);
      resetDoctorSelection();
      setHasSearched(true);
    },
  });

  useEffect(() => {
    const selectedCountryCode = formik.values.COUNTRY;

    if (selectedCountryCode) {
      const states = State.getStatesOfCountry(selectedCountryCode);
      const formattedStates = states.map((state) => ({
        label: state.name,
        value: state.isoCode,
      }));
      setStateOptions(formattedStates);

      if (formik.values.STATES !== "") {
        formik.setFieldValue("STATES", "");
      }
    } else {
      setStateOptions([]);
    }
  }, [formik.values.COUNTRY]);

  return (
    <main className="flex flex-col md:flex-row max-w-7xl  mx-auto py-8">
      <div
        className="flex flex-col w-full md:w-[38%] lg:w-[28%] xl:w-[28%] xl:border xl:border-border-gray 
   xl:border-b-0 xl:border-l-0 lg:border lg:border-border-gray  md:border md:border-border-gray  md:border-b-0 md:border-l-0 
   lg:border-b-0 lg:border-l-0 bg-white"
      >
        <DoctorNameSearch />
        <form onSubmit={formik.handleSubmit} className=" space-y-6 pt-5 ">
          <div className="xl:w-75 lg:w-60 md:w-58 m-0 p-0 text-black">
            {FILTER_DROPDOWNS.map(({ label, id, options, placeholder }) => {
              const isStateField = id === "STATES";
              const fieldOptions = isStateField ? stateOptions : options;

              return (
                <FormSelect
                  key={id}
                  label={label}
                  name={id}
                  value={formik.values[id]}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  options={fieldOptions}
                  placeholder={placeholder}
                  touched={formik.touched[id]}
                  error={formik.errors[id]}
                  itemsAlign="Left"
                />
              );
            })}
          </div>
          <div className="xl:w-75 lg:w-60 md:w-58 m-0 p-0">
            <span className="block text-md font-semibold text-black mb-1">
              {SEARCH_DOCTOR_TEXT.GENDER_LABEL}
            </span>
            <div className="flex items-center space-x-4">
              {GENDERS.map((gender) => {
                const isChecked = formik.values.GENDERS === gender;
                return (
                  <label
                    key={gender}
                    className="flex text-sm items-center space-x-2 h-10"
                  >
                    <input
                      type="radio"
                      name={SEARCH_DOCTOR_FIELDS.GENDERS}
                      value={gender}
                      checked={isChecked}
                      onChange={formik.handleChange}
                      className="w-3 h-3 border-secondary-purple 
                    rounded-full appearance-none accent-secondary-purple
                     checked:appearance-auto checked:bg-secondary-purple
                      checked:border-secondary-purple border-2"
                    />
                    <span
                      className={`text-md ${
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
              <p className="text-error-red text-xs mt-1">
                {formik.errors.GENDERS}
              </p>
            )}
          </div>

          <FormSelectCheckbox
            label={SEARCH_DOCTOR_TEXT.SPECIALITIES_LABEL}
            name="SPECIALITIES"
            options={filteredSpecialities}
            loadMoreLabel={SEARCH_DOCTOR_TEXT.LOAD_MORE}
            formik={formik}
          />

          <div className="xl:w-75 lg:w-60 md:w-58 m-0 p-0">
            <label
              htmlFor={SEARCH_DOCTOR_FIELDS.EXPERIENCE}
              className="block text-md text-secondary-purple font-normal mb-2"
            >
              <span className="text-black font-semibold">
                {SEARCH_DOCTOR_TEXT.EXPERIENCE_FIRST_LABEL}
              </span>
              {SEARCH_DOCTOR_TEXT.EXPERIENCE_LABEL(formik.values.EXPERIENCE)}
            </label>
            <input
              id={SEARCH_DOCTOR_FIELDS.EXPERIENCE}
              name={SEARCH_DOCTOR_FIELDS.EXPERIENCE}
              type="range"
              min="0"
              max="40"
              value={formik.values.EXPERIENCE}
              onChange={formik.handleChange}
              className="accent-secondary-purple w-full"
            />
          </div>

          <div className="flex justify-center items-end">
            <Button
              type="submit"
              title={SEARCH_DOCTOR_TEXT.SHOW_DOCTORS_BUTTON}
              className="w-40 p-3 bg-secondary-purple text-sm font-semibold rounded hover:bg-primary-purple"
            />
          </div>
        </form>
      </div>

      <section className="w-full md:w-[72%] xl:border-t  xl:border-secondary-gray lg:border-t  lg:border-secondary-gray md:border-t  md:border-secondary-gray">
        <div className="min-h-screen bg-white flex flex-col items-center  pt-4">
          <div className="max-w-[900px] w-full mx-auto">
            <DoctorList
              doctors={hasSearched ? filteredDoctors : doctors}
              onSelectDoctor={setSelectedDoctor}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default SearchDoctor;
