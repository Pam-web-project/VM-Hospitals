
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
    <div className="flex flex-col items-center w-full">
      <p className="font-[Poppins] font-semibold text-[15px] mb-1">{label}</p>
      <div className="w-full border px-4 py-2 rounded border-secondary-purple bg-lavender">
        <input
          type={type}
          className="w-full placeholder-medium-gray focus:outline-none font-[Poppins] text-center"
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        />
      </div>
      {touched && error && (
        <div className="text-red-500 text-md mt-1">{error}</div>
      )}
    </div>
  );
};

export default FormInput;
