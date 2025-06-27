import { useState, useRef, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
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
  itemsAlign = "left",
  showSearchIcon = false,
}) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const filteredOptions = options.filter((option) => {
    const optionLabel = typeof option === "object" ? option.label : option;
    return optionLabel.toLowerCase().includes(query.toLowerCase());
  });

  const handleSelect = (selectedValue) => {
    onChange({
      target: {
        name,
        value: selectedValue,
      },
    });
    setIsOpen(false);
    setQuery("");
  };

  const selectedLabel =
    (typeof options.find((opt) => opt.value === value) === "object"
      ? options.find((opt) => opt.value === value)?.label
      : value) || "";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="flex flex-col w-full relative font-Poppins"
    >
      {label && <label className="text-sm font-semibold  mb-2">{label}</label>}

      <div
        className={`flex items-center h-10 rounded bg-light-light-purple overflow-hidden border ${
          touched && error ? "border-danger" : "border-secondary-purple"
        }`}
      >
        <input
          type="text"
          name={name}
          placeholder={placeholder}
          value={isOpen ? query : selectedLabel}
          onFocus={() => setIsOpen(true)}
          onBlur={onBlur}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-grow px-4 text-sm  placeholder-medium-gray text-black focus:outline-none"
        />
        {showSearchIcon ? (
          <button
            type="button"
            className="bg-secondary-purple h-full px-3 flex items-center justify-center"
          >
            <FaSearch className="text-white text-sm" />
          </button>
        ) : (
          <MdKeyboardArrowDown className="text-secondary-purple text-xl mr-2" />
        )}
      </div>

      {isOpen && (
        <ul
          className={`absolute top-14 left-0 z-10 w-full mt-1 max-h-40 overflow-y-auto bg-white border border-secondary-purple rounded shadow-md text-sm ${
            itemsAlign === "center" ? "text-center" : "text-left"
          }`}
        >
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => {
              const label = option.label || option;
              const val = option.value || option;
              return (
                <li
                  key={val}
                  className="px-4 py-2 hover:bg-secondary-purple hover:text-white cursor-pointer transition-all"
                  onClick={() => handleSelect(val)}
                >
                  {label}
                </li>
              );
            })
          ) : (
            <li className="px-4 py-2 text-gray-400">No options found</li>
          )}
        </ul>
      )}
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
export default FormSelect;
