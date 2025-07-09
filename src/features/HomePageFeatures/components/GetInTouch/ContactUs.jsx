import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Mail, Phone, MapPin, PhoneCall } from "lucide-react";
import doctorImg from "@src/assets/jpg/doctorBanner.jpg";
import { CONTACT_PAGE_CONTENT as TEXT } from "@src/features/HomePageFeatures/constants/constants";
import Button from "@src/components/common/Button";
import PhoneInputWithCountryDropdown from "@src/components/common/PhoneInputWithCountryCode";

const TrimmedInput = ({ name, formik, ...rest }) => (
  <input
    {...rest}
    name={name}
    value={formik.values[name]}
    onChange={(e) =>
      formik.setFieldValue(name, e.target.value.replace(/^\s+/, ""))
    }
    onBlur={(e) => {
      formik.setFieldValue(name, e.target.value.trim());
      formik.handleBlur(e);
    }}
  />
);

const ContactInfoItem = ({ icon, text, link }) => {
  const Icon = icon;

  return (
    <div className="flex items-start gap-2">
      <Icon className="text-[var(--color-secondary-purple)] w-5 h-5 shrink-0 mt-0.5" />
      {link ? (
        <a
          href={link}
          className="text-[var(--color-mail-blue)] underline text-sm sm:text-base"
        >
          {text}
        </a>
      ) : (
        <p className="text-sm sm:text-base text-[var(--color-black)] leading-snug">
          {text}
        </p>
      )}
    </div>
  );
};

const ContactUs = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      COUNTRY_CODE: "+91",
      PHONE: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .trim()
        .matches(/^[A-Za-z\s]+$/, "Only alphabets are allowed")
        .required("Name is required"),
      email: Yup.string()
        .trim()
        .email("Invalid email")
        .required("Email is required"),
      COUNTRY_CODE: Yup.string().required("Country code is required"),
      PHONE: Yup.string()
        .required("Phone number is required")
        .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
      message: Yup.string()
        .trim()
        .required("Message is required")
        .max(250, "Message should not exceed 250 characters"),
    }),
    onSubmit: (values, { resetForm }) => {
      const fullPhone = `${values.COUNTRY_CODE}${values.PHONE}`;
      const payload = {
        ...values,
        mobile: fullPhone,
      };
      console.log("Form submitted:", payload);
      alert("Message sent successfully!");
      resetForm();
    },
  });

  return (
    <section className="w-full max-w-[1440px] mx-auto bg-[var(--color-white)] font-[var(--font-poppins)] pt-0 mt-0">
      <div className="w-full max-h-[320px] overflow-hidden">
        <img
          src={doctorImg}
          alt={TEXT.BANNER_ALT}
          className="w-full h-full object-cover rounded-b-xl"
        />
      </div>

      <div className="py-10 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
        <div className="bg-[var(--color-error-purple)] rounded-xl p-4 sm:p-6 md:p-8 xl:p-12">
          <h2 className="text-center text-xl sm:text-2xl md:text-3xl xl:text-4xl font-semibold text-[var(--color-black)] mb-8 leading-snug whitespace-pre-line">
            {TEXT.HEADING}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            <div className="space-y-10">
              {[TEXT.MADURAI, TEXT.DINDIGUL].map((location, index) => (
                <div key={index}>
                  <h3 className="text-base sm:text-lg font-semibold text-[var(--color-primary-purple)] mb-4">
                    {location.TITLE}
                  </h3>
                  <div className="space-y-2">
                    <ContactInfoItem
                      icon={MapPin}
                      text={
                        <div className="space-y-2">
                          <p className="font-semibold mb-3">
                            {location.LOCATION_TITLE}
                          </p>
                          {location.ADDRESS.split("\n").map((line, idx) => (
                            <p key={idx}>{line}</p>
                          ))}
                        </div>
                      }
                    />
                    <ContactInfoItem
                      icon={Mail}
                      text={location.EMAIL}
                      link={`mailto:${location.EMAIL}`}
                    />
                    <ContactInfoItem icon={Phone} text={location.PHONE} />
                    <ContactInfoItem
                      icon={PhoneCall}
                      text={location.CLAIM_PHONE || location.EMERGENCY}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[var(--color-white)] shadow-lg p-4 sm:p-6 md:p-8 rounded-2xl">
              <h3 className="text-sm sm:text-base text-[var(--color-departments-sub-text)] font-medium mb-2">
                {TEXT.FORM.TITLE}
              </h3>
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--color-black)] mb-6">
                {TEXT.FORM.SUBTITLE}
              </h2>

              <form onSubmit={formik.handleSubmit} className="space-y-6">
                {["name", "email"].map((field) => (
                  <div key={field} className="space-y-1">
                    <TrimmedInput
                      name={field}
                      type={field === "email" ? "email" : "text"}
                      formik={formik}
                      placeholder={
                        TEXT.FORM[`${field.toUpperCase()}_PLACEHOLDER`]
                      }
                      className={`w-full p-3 rounded-md text-sm sm:text-base
                        bg-[var(--color-light-light-purple)]
                        border
                        ${
                          formik.touched[field] && formik.errors[field]
                            ? "border-[var(--color-error-red)]"
                            : "border-[var(--color-secondary-purple)]"
                        }
                        focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary-purple)]`}
                    />
                    <div className="min-h-[20px]">
                      {formik.touched[field] && formik.errors[field] && (
                        <p className="text-[var(--color-error-red)] text-sm">
                          {formik.errors[field]}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                <PhoneInputWithCountryDropdown
                  label={TEXT.FORM.MOBILE_LABEL}
                  countryCodeValue={formik.values.COUNTRY_CODE}
                  phoneValue={formik.values.PHONE}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  touched={formik.touched}
                  errors={formik.errors}
                  phoneName="PHONE"
                  countryCodeName="COUNTRY_CODE"
                  placeholder={TEXT.FORM.MOBILE_PLACEHOLDER}
                />

                <div className="space-y-1">
                  <textarea
                    name="message"
                    placeholder={TEXT.FORM.MESSAGE_PLACEHOLDER}
                    maxLength={250}
                    rows={4}
                    className={`w-full p-3 rounded-md resize-none text-sm sm:text-base
                      bg-[var(--color-light-light-purple)]
                      border 
                      ${
                        formik.touched.message && formik.errors.message
                          ? "border-[var(--color-error-red)]"
                          : "border-[var(--color-secondary-purple)]"
                      }
                      focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary-purple)]`}
                    value={formik.values.message}
                    onChange={(e) =>
                      formik.setFieldValue(
                        "message",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                    onBlur={(e) => {
                      formik.setFieldValue("message", e.target.value.trim());
                      formik.handleBlur(e);
                    }}
                  />
                  <div className="flex justify-between text-sm text-[var(--color-departments-sub-text)] min-h-[20px]">
                    {formik.touched.message && formik.errors.message ? (
                      <p className="text-[var(--color-error-red)] text-sm">
                        {formik.errors.message}
                      </p>
                    ) : (
                      <span>&nbsp;</span>
                    )}
                    <span>{formik.values.message.length}/250</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  onClick={formik.handleSubmit}
                  title={
                    formik.isSubmitting
                      ? TEXT.FORM.SUBMITTING_BUTTON
                      : TEXT.FORM.SUBMIT_BUTTON
                  }
                  className="text-sm sm:text-base font-semibold px-6 py-2 border-2 rounded-lg w-fit h-fit flex items-center justify-center gap-2 cursor-pointer
                    transition-all duration-500 ease-in-out
                    bg-[var(--color-secondary-purple)] border-[var(--color-secondary-purple)] text-[var(--color-white)]
                    hover:bg-[var(--color-white)] hover:text-[var(--color-secondary-purple)]
                    disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
