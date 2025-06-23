import * as Yup from "yup";

const firstNameExp = /^[A-Za-z]{2,50}$/;
const lastNameExp = /^[A-Za-z]{2,50}$/;
const phoneRegexExp = /^[6-9]\d{9}$/;
const emailExp = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const pincodeExp = /^[1-9][0-9]{5}$/;

const validationSchema = Yup.object({
  hospitalLocation: Yup.string().required(
    "Please select the Hospital location"
  ),

  gender: Yup.string().required("Please select the Gender"),

  firstName: Yup.string()
    .matches(firstNameExp, "Invalid First name")
    .required("First name is required"),

  lastName: Yup.string()
    .matches(lastNameExp, "Invalid Last name")
    .required("First name is required"),

  mobileNumber: Yup.string()
    .matches(phoneRegexExp, "Invalid Phone number")
    .required("Phone number is required"),

  email: Yup.string()
    .matches(emailExp, "Invalid Email ID")
    .required("Email ID is required"),

  dateOfBirth: Yup.string().required("Date of birth is required"),

  idProof: Yup.string().required("Please select any ID proof"),

  idNo: Yup.string().required("Id number is required"),

  pincode: Yup.string()
    .matches(pincodeExp, "Invalid Pincode")
    .required("Pincode is required"),

  emergencyContact: Yup.string()
    .matches(phoneRegexExp, "Invalid Phone Number")
    .required("Pincode is required"),

    confirmation: Yup.boolean()
  .oneOf([true], " Please confirm the terms and conditions")
  .required(" Confirmation required"),
});

export default validationSchema;
