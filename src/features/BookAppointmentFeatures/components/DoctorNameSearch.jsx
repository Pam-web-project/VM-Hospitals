import { useEffect } from "react";
import { useDoctorList } from "@src/context/DoctorListContext";
import FormSelect from "@src/components/common/Selectfield";
import { useFormik } from "formik";
import { SEARCH_DOCTOR_TEXT } from "@src/features/BookAppointmentFeatures/constants/constants";
import { searchNameSchema } from "@src/features/BookAppointmentFeatures/schema/searchDoctorSchema";
import { SEARCH_DOCTOR_FIELDS } from "@src/features/BookAppointmentFeatures/constants/constants";

const DoctorNameSearch = () => {
  const { allDoctor, setSelectedDoctor } = useDoctorList();

  const doctorNameOptions = allDoctor.map((doc) => ({
    label: doc.name,
    value: doc.name,
  }));

  const formik = useFormik({
    initialValues: { SEARCH: "" },
    validationSchema: searchNameSchema,
    onSubmit: (values) => {
      const result = allDoctor.find((doc) =>
        doc.name.toLowerCase().includes(values.SEARCH.toLowerCase())
      );
      if (result) {
        setSelectedDoctor(result);
      }
    },
  });

  useEffect(() => {
    if (formik.values.SEARCH) {
      formik.handleSubmit();
    }
  }, [formik.values.SEARCH]);

  return (
    <form onSubmit={formik.handleSubmit} className="w-full  space-y-4">
      <div className="border-b border-border-gray    py-6">
        <div className="space-y-6 xl:w-75 lg:w-60 md:w-58 ">
          <FormSelect
            label={SEARCH_DOCTOR_TEXT.SEARCH_LABEL}
            name={SEARCH_DOCTOR_FIELDS.SEARCH}
            placeholder={SEARCH_DOCTOR_TEXT.SEARCH_PLACEHOLDER}
            value={formik.values.SEARCH}
            onChange={(e) => {
              formik.setFieldValue("SEARCH", e.target.value);
            }}
            onBlur={formik.handleBlur}
            error={formik.errors.SEARCH}
            touched={formik.touched.SEARCH}
            options={doctorNameOptions}
            showSearchIcon={true}
          />
        </div>
      </div>
    </form>
  );
};

export default DoctorNameSearch;
