import * as Yup from "yup";
import { ERROR_MESSAGES } from "@src/features/BookAppointmentFeatures/constants/constants";

export const searchDoctorSchema = Yup.object().shape({
  SEARCH: Yup.string()
    .min(2, ERROR_MESSAGES.SEARCH.MIN)
    .required(ERROR_MESSAGES.SEARCH.REQUIRED),
  HOSPITAL: Yup.string().required(ERROR_MESSAGES.HOSPITAL),
  COUNTRY: Yup.string().required(ERROR_MESSAGES.COUNTRY),
  STATES: Yup.string().required(ERROR_MESSAGES.STATES),
  GENDERS: Yup.string().required(ERROR_MESSAGES.GENDERS),
  SPECIALITIES: Yup.array().min(1, ERROR_MESSAGES.SPECIALITIES),
  EXPERIENCE: Yup.number()
    .min(0, ERROR_MESSAGES.EXPERIENCE.MIN)
    .max(30, ERROR_MESSAGES.EXPERIENCE.MAX),
});
