import { countryList } from "@src/utils/countryOptions";

export const INITIAL_FORM_VALUES = {
  TREATMENT_FOR: "",
  NAME: "",
  PHONE: "",
  COUNTRY_CODE: "+91",
};

export const COUNTRY_CODES = [
  { LABEL: "+91", VALUE: "+91" },
  { LABEL: "+1", VALUE: "+1" },
  { LABEL: "+44", VALUE: "+44" },
];

export const APPOINTMENT_TEXT = {
  HEADING: "Search for Doctor, Make an Appointment",
  SUBHEADING:
    "Discover the best doctors, clinics, hospitals, nearest cities that suit your calendar.",
  TREATMENT_LABEL: "Only for Medical Treatment",
  TREATMENT_INQUIRY: "Treatment inquiry for",
  TREATMENT_OPTIONS: {
    MYSELF: "Myself",
    SOMEONE: "Someone",
  },
  NAME_LABEL: "Name",
  NAME_PLACEHOLDER: "Enter patients name",
  PHONE_LABEL: "Phone",
  PHONE_PLACEHOLDER: "xxxxxxxxxx",
  SUBMIT_BUTTON: "Submit",
};

export const SEARCH_DOCTOR_TEXT = {
  SEARCH_LABEL: "Search",
  SEARCH_PLACEHOLDER: "Search doctor",
  FILTERS_LABEL: "Filters",
  CANCEL_BUTTON: "Cancel",
  GENDER_LABEL: "Gender of doctor",
  SPECIALITIES_LABEL: "Speciality",
  EXPERIENCE_FIRST_LABEL: "Experience : ",
  EXPERIENCE_LABEL: (value) => `from ${value} years`,
  SHOW_DOCTORS_BUTTON: "Show Doctors",
  LOAD_MORE: "Load More",
  NO_OPTION: "No options found",
  PLACEHOLDER:"placeholder"
};

export const INITIAL_SEARCH_FORM_VALUES = {
  HOSPITAL: "",
  COUNTRY: "",
  STATES: "",
  GENDERS: "",
  SPECIALITIES: [],
  EXPERIENCE: 10,
};

export const SEARCH_DOCTOR_FIELDS = {
  SEARCH: "SEARCH",
  HOSPITAL: "HOSPITAL",
  COUNTRY: "COUNTRY",
  STATES: "STATES",
  GENDERS: "GENDERS",
  EXPERIENCE: "EXPERIENCE",
  SPECIALITIES: "SPECIALITIES",
};

export const DROPDOWN_OPTIONS = {
  HOSPITALS: [
    {
      label: "Vadamalayan Hospitals – Madurai",
      value: "Vadamalayan Hospitals – Madurai",
    },
    {
      label: "Vadamalayan Hospitals – Dindigul",
      value: "Vadamalayan Hospitals – Dindigul",
    },
  ]
};

export const FILTER_DROPDOWNS = [
  {
    placeholder: "Select hospital",
    label: "Select hospital",
    id: "HOSPITAL",
    options: DROPDOWN_OPTIONS.HOSPITALS,
  },
  {
    placeholder: "Select Country",
    id: "COUNTRY",
    label: "Country",
    options: countryList,
  },
  {
    placeholder: "Select district or state",
    id: "STATES",
    label: "District or State",
    options: [],
  },
];

export const GENDERS = ["Male", "Female"];

export const TREATMENT_RADIO_OPTIONS = [
  { LABEL: "Myself", VALUE: "myself" },
  { LABEL: "Someone", VALUE: "someone" },
];

export const APPOINTMENT_FIELDS = {
  TREATMENT_FOR: "TREATMENT_FOR",
  NAME: "NAME",
  COUNTRY_CODE: "COUNTRY_CODE",
  PHONE: "PHONE",
};

export const ERROR_MESSAGES = {
  REQUIRED: "This field is required.",
  SEARCH: {
    MIN: "Enter at least 2 characters",
    REQUIRED: "Search is required",
  },
  HOSPITAL: "Select a hospital",
  COUNTRY: "Select a country",
  STATES: "Select a state",
  GENDERS: "Please select gender",
  SPECIALITIES: "Select at least one specialities",
  EXPERIENCE: {
    MIN: "Minimum 0 years",
    MAX: "Maximum 40 years",
    TYPE_ERROR: "Experience must be a number",
    INTEGER: "Experience must be a whole number",
  },
  TREATMENT_FOR: {
    REQUIRED: "Required",
    ONE_OF: "Please select an option",
  },
  NAME: {
    MIN: "Must be at least 2 letters",
    MAX: "Name must be less than 50 characters",
    INVALID: "Only alphabets and single spaces allowed",
    REQUIRED: "Name is required",
  },
  COUNTRY_CODES: "Country code is required",
  PHONE: {
    REQUIRED: "Phone number is required",
    INVALID: "Enter a valid phone number",
  },
};

export const DOCTOR_CARD = {
  REVIEW: "Reviews",
};

export const DOCTOR_PROFILE = {
  REVIEW: "Reviews",
  VIEWPROFILE: "View Profile",
  DEGREE: " Degree",
  DEGDETAILS: " DDS, DMD",
  SPECIALITY: "Speciality",
  CHAMBER: " Chamber",
  SELECT_DATE: "Select a date",
  SELECTED: "Selected:",
  VADAMALAYAN_HOSPITAL: "Vadamalayan Hospital, Chennai",
};



export const DOCTOR_LIST = {
  NO_OPTION_FOUND: "No doctors found for the selected filters.",
  LOADING_MORE: "Loading more doctors...",
};

export const EMPTY_MESSAGE = {
  EMPTY_MESSAGE_FOUND: "Message cannot be empty.",
  MESSAGE_SENT: "Message sent",
};
