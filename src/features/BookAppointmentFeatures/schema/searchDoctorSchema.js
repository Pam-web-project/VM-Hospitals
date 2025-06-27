import * as Yup from "yup";
import {
  ERROR_MESSAGES,
  DROPDOWN_OPTIONS,
  GENDERS,
} from "@src/features/BookAppointmentFeatures/constants/constants";

const hospitalValues = DROPDOWN_OPTIONS.HOSPITALS.map((h) => h.value);

export const searchDoctorSchema = Yup.object().shape({


  HOSPITAL: Yup.string()
    .oneOf(hospitalValues, ERROR_MESSAGES.HOSPITAL)
    .required(ERROR_MESSAGES.HOSPITAL),

  COUNTRY: Yup.string().required(ERROR_MESSAGES.COUNTRY),

  STATES: Yup.string().required(ERROR_MESSAGES.STATES),

  GENDERS: Yup.string()
    .oneOf(GENDERS, ERROR_MESSAGES.GENDERS)
    .required(ERROR_MESSAGES.GENDERS),

  SPECIALITIES: Yup.array()
    .of(Yup.string())
    .min(1, ERROR_MESSAGES.SPECIALITIES),

  EXPERIENCE: Yup.number()
    .typeError(ERROR_MESSAGES.EXPERIENCE.TYPE_ERROR)
    .integer(ERROR_MESSAGES.EXPERIENCE.INTEGER)
    .min(0, ERROR_MESSAGES.EXPERIENCE.MIN)
    .max(40, ERROR_MESSAGES.EXPERIENCE.MAX),
});


export const searchNameSchema = Yup.object().shape({
  SEARCH: Yup.string()
    .trim()
    .min(2,ERROR_MESSAGES.SEARCH.MIN)
    .required(ERROR_MESSAGES.SEARCH.REQUIRED),
});