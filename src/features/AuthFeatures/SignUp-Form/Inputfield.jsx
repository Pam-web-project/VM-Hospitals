const FormInput = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  type = "text",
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
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className="w-full px-4 text-sm placeholder-medium-gray text-black bg-transparent focus:outline-none"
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

export default FormInput;
