import LanguageIcon from "@mui/icons-material/Language";
import { countries } from "countries-list";
import { CONSTANT_SIGNUP } from "@src/components/constants/constants";
import validationSchema from "@src/features/AuthFeatures/SignUp-Form/validationSchema";
import { useFormik } from "formik";
import FormInput from "@src/features/AuthFeatures/SignUp-Form/Inputfield";
import FormSelect from "@src/features/AuthFeatures/SignUp-Form/Selectfield";
import FormDateInput from "@src/features/AuthFeatures/SignUp-Form/DateField";
import { useNavigate } from "react-router";
const SignupForm = () => {
  const navigate = useNavigate();
  const countryList = Object.entries(countries);
  const nationalityOptions = countryList.map(([_, country]) => ({
    label: country.name,
    value: country.name,
  }));
  const formik = useFormik({
    initialValues: {
      hospitalLocation: "",
      prefferedLanguage: "",
      nationality: "",
      gender: "",
      salutation: "",
      firstName: "",
      middleName: "",
      lastName: "",
      mobileNumber: "",
      email: "",
      dateOfBirth: "",
      maritalStatus: "",
      idProof: "",
      idNo: "",
      pincode: "",
      emergencyContact: "",
      confirmation: false,
    },
    validationSchema,
    onSubmit: () => navigate("/login"),
  });
  return (
    <form
      className="w-full max-w-screen-xl mx-auto h-screen p-4"
      onSubmit={formik.handleSubmit}
    >
      <div className="mx-3 my-8 flex">
        <div className="flex items-center justify-center w-56 border px-4 py-2 rounded border-secondary-purple bg-lavender">
          <LanguageIcon className="text-secondary-purple" />
          <select className=" text-medium-gray focus:outline-none font-[Poppins] text-center">
            <option defaultValue={CONSTANT_SIGNUP.ENGLISH}>
              {CONSTANT_SIGNUP.ENGLISH}
            </option>
            <option>{CONSTANT_SIGNUP.TAMIL}</option>
            <option>{CONSTANT_SIGNUP.KANNADA}</option>
            <option>{CONSTANT_SIGNUP.TELUGU}</option>
            <option>{CONSTANT_SIGNUP.MALAYALAM}</option>
            <option>{CONSTANT_SIGNUP.HINDI}</option>
          </select>
        </div>
        <div className="w-[60%]  flex justify-center">
          <p className="text-black font-[Poppins] font-extrabold text-[30px] ">
            {CONSTANT_SIGNUP.SIGNUP}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
        <FormSelect
          label={CONSTANT_SIGNUP.HOSPITAL_LOCATION}
          name="hospitalLocation"
          value={formik.values.hospitalLocation}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={[
            { label: CONSTANT_SIGNUP.MADURAI, value: "Madurai" },
            { label: CONSTANT_SIGNUP.DINDUGAL, value: "Dindugal" },
          ]}
          placeholder={CONSTANT_SIGNUP.SELECT_HOSPITAL}
          touched={formik.touched.hospitalLocation}
          error={formik.errors.hospitalLocation}
        />
        <FormSelect
          label={CONSTANT_SIGNUP.PREFERRED_LANGUAGE}
          name="prefferedLanguage"
          value={formik.values.prefferedLanguage}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={[
            { label: CONSTANT_SIGNUP.ENGLISH, value: "English" },
            { label: CONSTANT_SIGNUP.TAMIL, value: "Tamil" },
            { label: CONSTANT_SIGNUP.KANNADA, value: "Kannada" },
            { label: CONSTANT_SIGNUP.TELUGU, value: "Telugu" },
            { label: CONSTANT_SIGNUP.MALAYALAM, value: "Malayalam" },
            { label: CONSTANT_SIGNUP.HINDI, value: "Hindi" },
          ]}
          placeholder={CONSTANT_SIGNUP.SELECT_LANGUAGE}
          touched={formik.touched.prefferedLanguage}
          error={formik.errors.prefferedLanguage}
        />
        <FormSelect
          label={CONSTANT_SIGNUP.NATIONALITY}
          name="nationality"
          value={formik.values.nationality}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={nationalityOptions}
          placeholder={CONSTANT_SIGNUP.SELECT_NATIONALITY}
          touched={formik.touched.nationality}
          error={formik.errors.nationality}
        />
        <FormSelect
          label={CONSTANT_SIGNUP.GENDER}
          name="gender"
          value={formik.values.gender}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={[
            { label: CONSTANT_SIGNUP.MALE, value: "Male" },
            { label: CONSTANT_SIGNUP.FEMALE, value: "Female" },
            { label: CONSTANT_SIGNUP.OTHER, value: "Other" },
          ]}
          placeholder={CONSTANT_SIGNUP.SELECT_GENDER}
          touched={formik.touched.gender}
          error={formik.errors.gender}
        />
        <FormSelect
          label={CONSTANT_SIGNUP.SALUTATION}
          name="salutation"
          value={formik.values.salutation}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={[
            { label: CONSTANT_SIGNUP.MR, value: "Mr" },
            { label: CONSTANT_SIGNUP.MRS, value: "Mrs" },
            { label: CONSTANT_SIGNUP.MS, value: "Ms" },
            { label: CONSTANT_SIGNUP.MISS, value: "Miss" },
          ]}
          placeholder={CONSTANT_SIGNUP.SELECT_SALUTATION}
          touched={formik.touched.salutation}
          error={formik.errors.salutation}
        />
        <FormInput
          label={CONSTANT_SIGNUP.FIRST_NAME}
          name="firstName"
          placeholder={CONSTANT_SIGNUP.ENTER_FIRST_NAME}
          value={formik.values.firstName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.firstName}
          error={formik.errors.firstName}
        />
        <FormInput
          label={CONSTANT_SIGNUP.MIDDLE_NAME}
          name="middleName"
          placeholder={CONSTANT_SIGNUP.ENTER_MIDDLE_NAME}
          value={formik.values.middleName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.middleName}
          error={formik.errors.middleName}
        />
        <FormInput
          label={CONSTANT_SIGNUP.LAST_NAME}
          name="lastName"
          placeholder={CONSTANT_SIGNUP.ENTER_LAST_NAME}
          value={formik.values.lastName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.lastName}
          error={formik.errors.lastName}
        />
        <FormInput
          label={CONSTANT_SIGNUP.MOBILE_NUMBER}
          name="mobileNumber"
          placeholder={CONSTANT_SIGNUP.ENTER_MOBILE_NUMBER}
          value={formik.values.mobileNumber}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.mobileNumber}
          error={formik.errors.mobileNumber}
        />
        <FormInput
          label={CONSTANT_SIGNUP.EMAIL}
          name="email"
          placeholder={CONSTANT_SIGNUP.ENTER_EMAIL_ID}
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.email}
          error={formik.errors.email}
        />
        <FormDateInput
          label={CONSTANT_SIGNUP.DATE_OF_BIRTH}
          name="dateOfBirth"
          value={formik.values.dateOfBirth}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.dateOfBirth}
          error={formik.errors.dateOfBirth}
        />
        <FormSelect
          label={CONSTANT_SIGNUP.MARITAL_STATUS}
          name="maritalStatus"
          value={formik.values.maritalStatus}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={[
            { label: CONSTANT_SIGNUP.DEFACTO, value: "Defacto" },
            { label: CONSTANT_SIGNUP.DIVORCED, value: "Divorced" },
            { label: CONSTANT_SIGNUP.ENGAGED, value: "Engaged" },
            { label: CONSTANT_SIGNUP.MARRIED, value: "Married" },
            { label: CONSTANT_SIGNUP.NOT_STATED, value: "Not stated" },
            { label: CONSTANT_SIGNUP.SEPARATED, value: "Separated" },
            { label: CONSTANT_SIGNUP.UN_MARRIED, value: "Un Married" },
            { label: CONSTANT_SIGNUP.WIDOWED, value: "Widowed" },
          ]}
          placeholder={CONSTANT_SIGNUP.SELECT_MARITAL_STATUS}
          touched={formik.touched.maritalStatus}
          error={formik.errors.maritalStatus}
        />
        <FormSelect
          label={CONSTANT_SIGNUP.ID_PROOF}
          name="idProof"
          value={formik.values.idProof}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          options={[
            { label: CONSTANT_SIGNUP.ADHAR_CARD, value: "Adhar Card" },
            {
              label: CONSTANT_SIGNUP.DRIVING_LICENSE,
              value: "Driving license",
            },
            {
              label: CONSTANT_SIGNUP.EMPLOYEE_ID_CARD,
              value: "Employee ID card",
            },
            { label: CONSTANT_SIGNUP.PAN_CARD, value: "Pan card" },
            { label: CONSTANT_SIGNUP.PASSPORT, value: "passport" },
            { label: CONSTANT_SIGNUP.VOTER_ID_CARD, value: "Voter id card" },
          ]}
          placeholder={CONSTANT_SIGNUP.SELECT_ID_PROOF}
          touched={formik.touched.idProof}
          error={formik.errors.idProof}
        />
        <FormInput
          label={CONSTANT_SIGNUP.ID_NO}
          name="idNo"
          placeholder={CONSTANT_SIGNUP.ENTER_ID_NO}
          value={formik.values.idNo}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.idNo}
          error={formik.errors.idNo}
        />
        <FormInput
          label={CONSTANT_SIGNUP.PINCODE}
          name="pincode"
          placeholder={CONSTANT_SIGNUP.ENTER_PINCODE}
          value={formik.values.pincode}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.pincode}
          error={formik.errors.pincode}
        />
        <FormInput
          label={CONSTANT_SIGNUP.EMERGENCY_CONTACT_NUMBER}
          name="emergencyContact"
          placeholder={CONSTANT_SIGNUP.ENTER_EMERGENCY_CONTACT_NUMBER}
          value={formik.values.emergencyContact}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.emergencyContact}
          error={formik.errors.emergencyContact}
        />
      </div>
      <div className="mt-6 ml-4 flex items-center gap-2">
        <input
          name="confirmation"
          type="checkbox"
          id="checkBox"
          className="w-5 h-5 accent-secondary-purple"
          checked={formik.values.confirmation}
          onChange={formik.handleChange}
        />
        <label htmlFor="checkBox">{CONSTANT_SIGNUP.CONFIRMATION}</label>
      </div>
      {formik.touched.confirmation && formik.errors.confirmation && (
        <div className="text-red-500 text-md mt-1 ml-4">
          {formik.errors.confirmation}
        </div>
      )}
      <button
        className="bg-secondary-purple text-white font-semibold py-2 px-12 rounded shadow-md hover:bg-royal-purple transition duration-300 ease-in-out ml-4 mt-8"
        type="submit"
      >
        {CONSTANT_SIGNUP.SIGNUP}
      </button>
    </form>
  );
};
export default SignupForm;
