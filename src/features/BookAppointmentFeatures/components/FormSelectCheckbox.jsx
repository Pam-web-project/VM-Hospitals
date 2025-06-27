import { useState } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { SEARCH_DOCTOR_TEXT } from "@src/features/BookAppointmentFeatures/constants/constants";

const FormSelectCheckbox = ({
  label,
  name,
  options,
  formik,
  loadMoreLabel 
}) => {
  const [isOpen, setIsOpen] = useState(true); 
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
    setQuery("");
  };

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(query.toLowerCase())
  );

  const displayedOptions = filteredOptions.slice(0, visibleCount);

  const selectedLabels = options
    .filter((option) => formik.values[name]?.includes(option.value))
    .map((option) => option.label)
    .join(", ");

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <div className="xl:w-75 lg:w-60 md:w-58 m-0 py-5 w-full">
      <label className="block text-lg font-semibold text-black mb-2">
        {label}
      </label>

      <div className="relative">
        <input
          type="text"
          placeholder={label}
          value={isOpen ? query : selectedLabels}
          onChange={(e) => isOpen && setQuery(e.target.value)}
          onClick={toggleDropdown}
          readOnly={!isOpen}
          className="w-full px-3 py-2 text-sm border placeholder-medium-gray border-secondary-purple rounded-md mb-4 bg-light-light-purple   text-gray pr-10 hover:border-secondary-purple focus:border-secondary-purple focus:outline-secondary-purple"
        />
        {isOpen ? (
          <MdKeyboardArrowUp
            className="absolute right-3 top-2.5 text-secondary-purple text-xl cursor-pointer"
            onClick={toggleDropdown}
          />
        ) : (
          <MdKeyboardArrowDown
            className="absolute right-3 top-2.5 text-secondary-purple text-xl cursor-pointer"
            onClick={toggleDropdown}
          />
        )}
      </div>

      {isOpen && (
        <div className="bg-light-light-purple border border-secondary-purple rounded-md p-3 space-y-3 max-h-64 overflow-y-auto relative z-10">
          {displayedOptions.length > 0 ? (
            displayedOptions.map((option) => (
              <div
                  key={option.id} 
                className="flex items-center justify-between text-sm text-gray-500"
              >
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name={name}
                    value={option.value}
                    checked={formik.values[name]?.includes(option.value)}
                    onChange={formik.handleChange}
                    className="peer hidden"
                  />
                  <div
                    className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center ${
                      formik.values[name]?.includes(option.value)
                        ? "bg-secondary-purple border-secondary-purple"
                        : "border-secondary-purple bg-white"
                    }`}
                  >
                    {formik.values[name]?.includes(option.value) && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="text-medium-gray">{option.label}</span>
                </label>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400 px-2">{SEARCH_DOCTOR_TEXT.NO_OPTION}</p>
          )}

          {visibleCount < filteredOptions.length && (
            <div className="text-end mt-3">
              <span
                className="text-secondary-purple underline font-semibold text-md cursor-pointer"
                onClick={handleLoadMore}
              >
                {loadMoreLabel}
              </span>
            </div>
          )}
        </div>
      )}

      {formik.touched[name] && formik.errors[name] && (
        <p className="text-error-red text-xs mt-1">{formik.errors[name]}</p>
      )}
    </div>
  );
};

export default FormSelectCheckbox;
