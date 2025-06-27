import React, { useState, useEffect, useRef } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { ERROR_MESSAGES } from "@src/components/constants/constants";

const PhoneInputWithCountryCode = ({
  label,
  countryCodeValue,
  phoneValue,
  onChange,
  onBlur,
  touched = {},
  errors = {},
  phoneName = "PHONE",
  countryCodeName = "COUNTRY_CODE",
  placeholder = "Enter phone number",
}) => {
  const [countries, setCountries] = useState([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef();

  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/AccessGateLabs/useful-jsons/master/country-codes/country-dial-code.json"
    )
      .then((res) => res.json())
      .then((data) => {
        const formatted = data
          .map((c) => c.dial_code)
          .filter((v, i, a) => a.indexOf(v) === i)
          .map((code) => ({ label: code, value: code }));
        setCountries(formatted);
      });
  }, []);

  const filtered = countries.filter((c) =>
    c.label.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
 
  const handleSelect = (dial) => {
    onChange({ target: { name: countryCodeName, value: dial } });
    setOpen(false);
    setSearch("");
  };

  const hasError =
    (touched[countryCodeName] && errors[countryCodeName]) ||
    (touched[phoneName] && errors[phoneName]);
 
  return (
    <div className="flex flex-col w-full font-Poppins" ref={ref}>
      {label && (
        <label className="text-sm font-semibold text-[var(--color-primary-purple)] mb-1">
          {label}
        </label>
      )}

      <div className="flex gap-2">
      
        <div className="relative w-[90px]">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`w-full h-11 px-2 pr-6 rounded bg-[var(--color-light-light-purple)] text-left text-sm
              ${
                touched[countryCodeName] && errors[countryCodeName]
                  ? "border-[var(--color-error-red)]"
                  : "border-[var(--color-secondary-purple)]"
              } border focus:outline-none`}
            className={`w-full h-11 px-2 pr-6 rounded bg-[var(--color-light-light-purple)] text-left text-sm
              ${
                touched[countryCodeName] && errors[countryCodeName]
                  ? "border-[var(--color-error-red)]"
                  : "border-[var(--color-secondary-purple)]"
              } border focus:outline-none`}
          >
            {countryCodeValue || "+91"}
          </button>
          <MdKeyboardArrowDown className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--color-secondary-purple)] pointer-events-none" />

          {open && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-[var(--color-secondary-purple)] rounded shadow max-h-48 overflow-y-auto text-sm">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="w-full px-2 py-2 border-b border-gray-200 focus:outline-none text-xs"
              />
              {filtered.length ? (
                filtered.map((c) => (
                  <div
                    key={c.value}
                    onClick={() => handleSelect(c.value)}
                    className="px-3 py-2 hover:bg-[var(--color-secondary-purple)] hover:text-white cursor-pointer"
                    className="px-3 py-2 hover:bg-[var(--color-secondary-purple)] hover:text-white cursor-pointer"
                  >
                    {c.label}
                  </div>
                ))
              ) : (
                <div className="px-3 py-2 text-gray-400">
                  {ERROR_MESSAGES.NO_RESULT}
                </div>
              )}
            </div>
          )}
        </div>
 
     
        <input
          type="tel"
          name={phoneName}
          placeholder={placeholder}
          value={phoneValue}
          onChange={(e) => {
            const trimmedStart = e.target.value.replace(/^\s+/, "");
            onChange({ target: { name: phoneName, value: trimmedStart } });
          }}
          onBlur={(e) => {
            const fullyTrimmed = e.target.value.trim();
            onChange({ target: { name: phoneName, value: fullyTrimmed } });
            onBlur(e);
          }}
          className={`h-11 px-4 w-full rounded bg-[var(--color-light-light-purple)] text-sm placeholder-[var(--color-medium-gray)] text-[var(--color-black)]
            ${
              touched[phoneName] && errors[phoneName]
                ? "border-[var(--color-error-red)]"
                : "border-[var(--color-secondary-purple)]"
            } border focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary-purple)]`}
        />
      </div>
 
      <div className="w-full min-h-[1.25rem] mt-1 text-sm">
        {hasError ? (
          <span className="text-[var(--color-error-red)]">
            {errors[phoneName] || errors[countryCodeName]}
          </span>
        ) : (
          <span className="invisible">placeholder</span>
        )}
      </div>
    </div>
  );
};

export default PhoneInputWithCountryCode;
