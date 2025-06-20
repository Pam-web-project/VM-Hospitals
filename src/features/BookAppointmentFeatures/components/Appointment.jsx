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
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#333]">
          {APPOINTMENT_TEXT.HEADING}
        </h1>
        <p className="text-gray-600 text-md mt-2 font-[Poppins]">
          {APPOINTMENT_TEXT.SUBHEADING}
        </p>
      </section>

      <section className="w-full px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap items-start justify-center  sm:gap-6 max-w-7xl mx-auto font-[Poppins] "
        >
          <div className="flex flex-col justify-center w-full md:w-[30%] h-full min-h-[88px]">
            <label className="text-lg font-semibold text-[#8E44AD] mb-2 text-center sm:text-left">
              {APPOINTMENT_TEXT.TREATMENT_LABEL}
            </label>
            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-700">
                {APPOINTMENT_TEXT.TREATMENT_INQUIRY}
              </p>
              {TREATMENT_RADIO_OPTIONS.map((opt) => {
                const isChecked = values.TREATMENT_FOR === opt.VALUE;
                return (
                  <label
                    key={opt.VALUE}
                    className={`flex items-center gap-1 text-sm ${
                      isChecked ? "text-[#8E44AD] font-medium" : "text-gray-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="TREATMENT_FOR"
                      value={opt.VALUE}
                      checked={isChecked}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-4 h-4 accent-[#8E44AD]"
                    />
                    {opt.LABEL}
                  </label>
                );
              })}
            </div>
            {touched.TREATMENT_FOR && errors.TREATMENT_FOR && (
              <p className="text-red-500 text-xs mt-1">
                {errors.TREATMENT_FOR}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full sm:w-[20%] min-h-[96px]">
            <label
              htmlFor="NAME"
              className="text-lg font-semibold text-gray-700 mb-2 text-center sm:text-left"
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
              className={`h-10 px-4 rounded bg-[#FDF7FF] border ${
                touched.NAME && errors.NAME
                  ? "border-red-500"
                  : "border-[#8E44AD]"
              } focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm`}
            />
            {touched.NAME && errors.NAME && (
              <p className="text-red-500 text-xs mt-1">{errors.NAME}</p>
            )}
          </div>

          <div className="flex flex-col w-full sm:w-[30%] min-h-[96px]">
            <label
              htmlFor="PHONE"
              className="text-lg font-semibold text-gray-700 mb-2 text-center sm:text-left"
            >
              {APPOINTMENT_TEXT.PHONE_LABEL}
            </label>
            <div className="flex gap-2 relative">
              <div className="relative w-[80px]">
                <select
                  name="COUNTRY_CODE"
                  value={values.COUNTRY_CODE}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`h-10 w-full px-2 pr-6 rounded bg-[#FDF7FF] border ${
                    touched.COUNTRY_CODE && errors.COUNTRY_CODE
                      ? "border-red-500"
                      : "border-[#8E44AD]"
                  } text-sm focus:outline-none focus:ring-2 focus:ring-[#8E44AD] appearance-none`}
                >
                  {COUNTRY_CODES.map((code) => (
                    <option key={code.VALUE} value={code.VALUE}>
                      {code.LABEL}
                    </option>
                  ))}
                </select>
                <div
                  className="pointer-events-none absolute right-1 
                top-1/2 transform -translate-y-1/2 text-[#8E44AD]"
                >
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
                className={`h-10 px-4 w-full rounded bg-[#FDF7FF] border ${
                  touched.PHONE && errors.PHONE
                    ? "border-red-500"
                    : "border-[#8E44AD]"
                } focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm`}
              />
            </div>

            {touched.PHONE && errors.PHONE && (
              <p className="text-red-500 text-xs mt-1">{errors.PHONE}</p>
            )}
          </div>

          <div className="w-full sm:w-[12%] flex flex-col items-start justify-end min-h-[75px]">
            <button
              type="submit"
              className="w-full h-10 bg-[#8E44AD] hover:bg-[#732d91] text-white font-semibold text-sm rounded transition"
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
