const FormSelect = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  options,
  error,
  touched,
  placeholder,
}) => {
  return (
    <div className="flex flex-col items-center w-full">
      <p className="font-[Poppins] font-semibold text-[15px] mb-1">{label}</p>
      <div className="w-full border px-4 py-2 rounded border-secondary-purple bg-lavender">
        <select
          className="w-full text-medium-gray focus:outline-none font-[Poppins] text-center"
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((option) => {
            if (typeof option === "object" && option.label && option.value) {
              return (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              );
            } else {
              console.warn("Invalid option format:", option);
              return null;
            }
          })}
        </select>
      </div>
      {touched && error && (
        <div className="text-red-500 text-md mt-1">{error}</div>
      )}
    </div>
  );
};

export default FormSelect;
