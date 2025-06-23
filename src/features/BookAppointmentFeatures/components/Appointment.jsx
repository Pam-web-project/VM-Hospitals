import { useFormik } from "formik";
import { MdKeyboardArrowDown } from "react-icons/md";
import {
  INITIAL_FORM_VALUES,
  COUNTRY_CODES,
  APPOINTMENT_TEXT,
  TREATMENT_RADIO_OPTIONS,
} from "@src/features/BookAppointmentFeatures/constants/constants";
import SearchDoctor from "@src/features/BookAppointmentFeatures/components/SearchDoctor";
import { appointmentSchema } from "@src/features/BookAppointmentFeatures/schema/appointmentSchema";

const Appointment = () => {
  const formik = useFormik({
    initialValues: INITIAL_FORM_VALUES,
    validationSchema: appointmentSchema,
    onSubmit: (values) => {
      console.log("Form values:", values);
    },
  });

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    formik;

  return (
    <>
      <section className="w-full py-6 px-4 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray">
          {APPOINTMENT_TEXT.HEADING}
        </h1>
        <p className="text-gray text-md mt-2 font-poppins">
          {APPOINTMENT_TEXT.SUBHEADING}
        </p>
      </section>

      <section className="w-full px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap items-start justify-center gap-4 sm:gap-6 max-w-7xl mx-auto font-poppins"
        >
          <div className="flex flex-col justify-evenly w-full sm:w-[28%] lg:w-[28%] min-h-[78px] md:w-full">
            <label className="text-lg font-semibold text-secondary-purple mb-1 text-center ">
              {APPOINTMENT_TEXT.TREATMENT_LABEL}
            </label>
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center gap-2 sm:gap-4 ">
              <p className="text-sm text-gray text-center ">
                {APPOINTMENT_TEXT.TREATMENT_INQUIRY}
              </p>
              <div className="flex gap-4  ">
                {TREATMENT_RADIO_OPTIONS.map((opt) => {
                  const isChecked = values.TREATMENT_FOR === opt.VALUE;
                  return (
                    <label
                      key={opt.VALUE}
                      className={`flex items-center  gap-1 text-sm ${
                        isChecked
                          ? "text-secondary-purple font-medium"
                          : "text-gray"
                      }`}
                    >
                      <input
                        type="radio"
                        name="TREATMENT_FOR"
                        value={opt.VALUE}
                        checked={isChecked}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-4 h-4  accent-secondary-purple"
                      />
                      {opt.LABEL}
                    </label>
                  );
                })}
              </div>
            </div>
            {touched.TREATMENT_FOR && errors.TREATMENT_FOR && (
              <p className="text-danger text-xs mt-1">{errors.TREATMENT_FOR}</p>
            )}
          </div>

          <div className="flex flex-col w-full sm:w-[25%] lg:w-[25%] md:w-full min-h-[96px]">
            <label
              htmlFor="NAME"
              className="text-lg font-semibold text-black mb-1 text-center "
            >
              {APPOINTMENT_TEXT.NAME_LABEL}
            </label>
            <input
              type="text"
              name="NAME"
              id="NAME"
              placeholder={APPOINTMENT_TEXT.NAME_PLACEHOLDER}
              value={values.NAME}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`h-11 px-4 rounded bg-input-bgColor border ${
                touched.NAME && errors.NAME
                  ? "border-danger"
                  : "border-secondary-purple"
              } focus:outline-none focus:ring-2 focus:ring-secondary-purple text-sm`}
            />
            {touched.NAME && errors.NAME && (
              <p className="text-danger text-xs mt-1">{errors.NAME}</p>
            )}
          </div>

          <div className="flex flex-col w-full sm:w-[26%] lg:w-[26%] md:w-full min-h-[96px]">
            <label
              htmlFor="PHONE"
              className="text-lg font-semibold text-black mb-1 text-center "
            >
              {APPOINTMENT_TEXT.PHONE_LABEL}
            </label>
            <div className="flex gap-2">
              <div className="relative w-[90px]">
                <select
                  name="COUNTRY_CODE"
                  value={values.COUNTRY_CODE}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`h-11 w-full px-2 pr-6 rounded bg-input-bgColor border ${
                    touched.COUNTRY_CODE && errors.COUNTRY_CODE
                      ? "border-danger"
                      : "border-secondary-purple"
                  } text-sm focus:outline-none focus:ring-2 focus:ring-secondary-purple appearance-none`}
                >
                  {COUNTRY_CODES.map((code) => (
                    <option key={code.VALUE} value={code.VALUE}>
                      {code.LABEL}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-secondary-purple">
                  <MdKeyboardArrowDown />
                </div>
              </div>

              <input
                type="tel"
                name="PHONE"
                id="PHONE"
                placeholder={APPOINTMENT_TEXT.PHONE_PLACEHOLDER}
                value={values.PHONE}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`h-11 px-4 w-full rounded bg-input-bgColor border ${
                  touched.PHONE && errors.PHONE
                    ? "border-danger"
                    : "border-secondary-purple"
                } focus:outline-none focus:ring-2 focus:ring-secondary-purple text-sm`}
              />
            </div>
            {touched.PHONE && errors.PHONE && (
              <p className="text-danger text-xs mt-1">{errors.PHONE}</p>
            )}
          </div>

          <div className="w-full sm:w-[12%] flex flex-col items-start justify-end min-h-[75px]">
            <button
              type="submit"
              className="w-full h-11 bg-secondary-purple hover:bg-primary-purple text-white font-semibold text-sm rounded transition"
            >
              {APPOINTMENT_TEXT.SUBMIT_BUTTON}
            </button>
          </div>
        </form>

        <div className="mt-2">
          <SearchDoctor />
        </div>
      </section>
    </>
  );
};

export default Appointment;
