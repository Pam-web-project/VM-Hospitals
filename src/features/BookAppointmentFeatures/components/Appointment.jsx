import { useFormik } from "formik";
import {
  INITIAL_FORM_VALUES,
  APPOINTMENT_TEXT,
  TREATMENT_RADIO_OPTIONS,
} from "@src/features/BookAppointmentFeatures/constants/constants";
import SearchDoctor from "@src/features/BookAppointmentFeatures/components/SearchDoctor";
import { appointmentSchema } from "@src/features/BookAppointmentFeatures/schema/appointmentSchema";
import Button from "@src/components/common/Button";
import PhoneInputWithCountryDropdown from "@src/components/common/PhoneInputWithCountryCode";

const Appointment = () => {
  const formik = useFormik({
    initialValues: INITIAL_FORM_VALUES,
    validationSchema: appointmentSchema,
    onSubmit: (values) => {
      console.log("Form values:", values);
      alert("Appointment booked successfully!");
    },
  });

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    formik;

  return (
    <>
      <section className="w-full py-6 px-4 text-center">
        <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-semibold ">
          {APPOINTMENT_TEXT.HEADING}
        </h1>
        <p className="text-medium-gray sm:text-xs md:text-sm lg:text-sm xl:text:md mt-2 font-poppins">
          {APPOINTMENT_TEXT.SUBHEADING}
        </p>
      </section>

      <section className="w-full px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap items-center justify-center xl:gap-6 lg:gap-4 sm:gap-6 md:gap-2 max-w-7xl mx-auto font-poppins"
        >
          <div className="flex flex-col w-full sm:w-[28%] lg:w-[28%] gap-2 min-h-[78px] md:w-full">
            <label className="text-lg font-semibold text-secondary-purple mb-1 text-center ">
              {APPOINTMENT_TEXT.TREATMENT_LABEL}
            </label>
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center  sm:gap-4 ">
              <p className="text-sm text-gray text-center ">
                {APPOINTMENT_TEXT.TREATMENT_INQUIRY}
              </p>
              <div className="flex gap-9">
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
                        className="w-3 h-3 border-secondary-purple 
                    rounded-full appearance-none accent-secondary-purple
                     checked:appearance-auto checked:bg-secondary-purple
                      checked:border-secondary-purple border-2"
                      />
                      {opt.LABEL}
                    </label>
                  );
                })}
              </div>
            </div>
            {touched.TREATMENT_FOR && errors.TREATMENT_FOR && (
              <p className="text-[var(--color-error-red)] text-sm mt-1">
                {errors.TREATMENT_FOR}
              </p>
            )}
          </div>

          <div className="flex flex-col w-full sm:w-[25%] lg:w-[25%] md:w-full min-h-[98px]">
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
              onChange={(e) => {
                let value = e.target.value;
                if (value.startsWith(" ")) {
                  value = value.trimStart();
                }
                value = value.replace(/\s{2,}/g, " ");
                formik.setFieldValue("NAME", value);
              }}
              onBlur={handleBlur}
              className={`h-11 px-4 rounded bg-light-light-purple border ${
                touched.NAME && errors.NAME
                  ? "border-error-red focus:ring-error-red"
                  : "border-secondary-purple focus:ring-secondary-purple "
              } focus:outline-none focus:ring-1  text-sm`}
            />
            {touched.NAME && errors.NAME && (
              <p className="text-error-red  text-sm mt-1">{errors.NAME}</p>
            )}
          </div>

          <div className="flex flex-col w-full sm:w-[26%] lg:w-[25%] md:w-full min-h-[94px]">
            <label
              htmlFor="PHONE"
              className="text-lg font-semibold text-black mb-1 text-center "
            >
              {APPOINTMENT_TEXT.PHONE_LABEL}
            </label>
            <PhoneInputWithCountryDropdown
              countryCodeValue={formik.values.COUNTRY_CODE}
              phoneValue={formik.values.PHONE}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              touched={formik.touched}
              errors={formik.errors}
              phoneName="PHONE"
              countryCodeName="COUNTRY_CODE"
              placeholder={APPOINTMENT_TEXT.PHONE_PLACEHOLDER}
            />
          </div>

          <div className="lg:w-[15%] w-[35%] md:w-[100%] flex flex-col items-start justify-end min-h-[50px]">
            <Button
              type="submit"
              title={APPOINTMENT_TEXT.SUBMIT_BUTTON}
              className="w-full h-11 bg-secondary-purple hover:bg-primary-purple text-sm font-semibold rounded transition"
            />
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
