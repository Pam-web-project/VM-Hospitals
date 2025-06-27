import { Country } from "country-state-city";

export const countryList = Country.getAllCountries().map((country) => ({
  label: country.name,
  value: country.isoCode, 
}));