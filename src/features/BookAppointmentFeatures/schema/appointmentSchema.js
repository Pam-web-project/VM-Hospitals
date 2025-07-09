import * as Yup from "yup";
import {
  ERROR_MESSAGES,
  TREATMENT_RADIO_OPTIONS,
} from "@src/features/BookAppointmentFeatures/constants/constants";
import { APPOINTMENT_FIELDS } from "@src/features/BookAppointmentFeatures/constants/constants";

export const appointmentSchema = Yup.object().shape({
  [APPOINTMENT_FIELDS.TREATMENT_FOR]: Yup.string()
    .oneOf(
      TREATMENT_RADIO_OPTIONS.map((opt) => opt.VALUE),
      ERROR_MESSAGES.TREATMENT_FOR.ONE_OF
    )
    .required(ERROR_MESSAGES.TREATMENT_FOR.REQUIRED),

  [APPOINTMENT_FIELDS.NAME]: Yup.string()
    .trim()
    .min(2, ERROR_MESSAGES.NAME.MIN)
    .max(50, ERROR_MESSAGES.NAME.MAX)
    .matches(
      /^[A-Za-z]+(?: [A-Za-z]+)*$/,
      ERROR_MESSAGES.NAME.INVALID
    )
    .required(ERROR_MESSAGES.NAME.REQUIRED),

  [APPOINTMENT_FIELDS.COUNTRY_CODE]: Yup.string().required(
    ERROR_MESSAGES.COUNTRY_CODES
  ),

  [APPOINTMENT_FIELDS.PHONE]: Yup.string()
    .trim()
    .matches(/^[6-9]\d{9}$/, ERROR_MESSAGES.PHONE.INVALID)
    .length(10, ERROR_MESSAGES.PHONE.INVALID)
    .required(ERROR_MESSAGES.PHONE.REQUIRED),
});
