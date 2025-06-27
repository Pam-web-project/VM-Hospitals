const FormDateInput = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  touched,
  error,
}) => {
  return (
    <div className="flex flex-col w-full relative font-Poppins">
      {label && <label className="text-sm font-semibold mb-2">{label}</label>}

      <div
        className={`flex items-center h-10 rounded bg-light-light-purple overflow-hidden border ${
          touched && error ? "border-danger" : "border-secondary-purple"
        }`}
      >
        <input
          type="date"
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full px-4 text-sm bg-transparent focus:outline-none 
              ${!value ? "text-medium-gray" : "text-black"}`}
        />
      </div>

      <div className="w-full min-h-[1.25rem] mt-1 text-sm">
        {touched && error ? (
          <span className="text-red-500">{error}</span>
        ) : (
          <span className="invisible">placeholder</span>
        )}
      </div>
    </div>
  );
};

export default FormDateInput;
