let countries = [];

export async function loadCountries() {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,region,population,flags"
    );

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("API did not return an array");
    }

    countries = data;

    console.log(`Loaded ${countries.length} countries`);

  } catch (error) {
    console.error("Failed to load countries:", error);
  }
}

export function getAllCountries() {
  return countries;
}

export function getCountriesByRegion(region) {
  return countries.filter(
    country =>
      country.region?.toLowerCase() === region.toLowerCase()
  );
}

export function getCountryByName(name) {
  return countries.find(
    country =>
      country.name.common.toLowerCase() === name.toLowerCase()
  );
}