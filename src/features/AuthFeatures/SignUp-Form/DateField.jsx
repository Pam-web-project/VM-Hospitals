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
    <div className="flex flex-col items-center w-full">
      <p className="font-[Poppins] font-semibold text-[15px] mb-1">{label}</p>
      <div className="w-full border px-4 py-2 rounded border-secondary-purple bg-lavender">
        <input
          type="date"
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className="w-full text-medium-gray focus:outline-none font-[Poppins] bg-transparent text-center"
        />
      </div>
      {touched && error && (
        <div className="text-red-500 text-md mt-1">{error}</div>
      )}
    </div>
  );
};

export default FormDateInput;
