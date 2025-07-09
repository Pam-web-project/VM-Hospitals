import * as Yup from "yup";
import { ERROR_MESSAGES } from "../constants/constants";

const firstNameExp = /^[A-Za-z]{2,50}$/;
const lastNameExp = /^[A-Za-z]{2,50}$/;
const phoneRegexExp = /^(?=(?:\D*\d){10,14}$)[6-9][0-9\-]*$/;
const emailExp = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const pincodeExp = /^[1-9][0-9]{5}$/;

const validationSchema = Yup.object({
  hospitalLocation: Yup.string().required(
    ERROR_MESSAGES.HOSPITAL_LOCATION_VALIDATION
  ),

  gender: Yup.string().required(ERROR_MESSAGES.GENDER_VALIDATION),

  firstName: Yup.string()
    .matches(firstNameExp, ERROR_MESSAGES.FIRSTNAME_REGEX_VALIDATION)
    .required(ERROR_MESSAGES.FIRSTNAME_VALIDATION),

  lastName: Yup.string()
    .matches(lastNameExp, ERROR_MESSAGES.LASTNAME_REGEX_VALIDATION)
    .required(ERROR_MESSAGES.LASTNAME_VALIDATION),

  mobileNumber: Yup.string()
    .matches(phoneRegexExp, ERROR_MESSAGES.PHONE_REGEX_VALIDATION)
    .required(ERROR_MESSAGES.PHONE_VALIADTION),

  email: Yup.string()
    .matches(emailExp, ERROR_MESSAGES.EMAIL_REGEX_VALIDATION)
    .required(ERROR_MESSAGES.EMAIL_VALIDATION),

  dateOfBirth: Yup.string().required(ERROR_MESSAGES.DATE_OF_BIRTH_VALIDATION),

  idProof: Yup.string().required(ERROR_MESSAGES.ID_PROOF_VALIDATION),

  idNo: Yup.string().required(ERROR_MESSAGES.ID_NUMBER_VALIDATION)
  .max(20,'Minimum 20 Characters'),


  pincode: Yup.string()
    .matches(pincodeExp, ERROR_MESSAGES.PINCODE_REGEX_VALIDATION)
    .required(ERROR_MESSAGES.PINCODE_VALIDATION),

  emergencyContact: Yup.string()
    .matches(phoneRegexExp, ERROR_MESSAGES.PHONE_REGEX_VALIDATION)
    .required(ERROR_MESSAGES.PHONE_VALIADTION),

  confirmation: Yup.boolean()
    .oneOf([true], ERROR_MESSAGES.ENSURE_CONFIRMATION_VALIDATION)
    .required(ERROR_MESSAGES.CONFIRMATION_VALIDATION),
});
export default validationSchema;
