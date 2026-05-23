import express from "express";

import {
  getAllCountries,
  getCountriesByRegion,
  getCountryByName
} from "../services/countryService.js";

const router = express.Router();

router.get("/", (req, res) => {
  const { region } = req.query;

  let result;

  if (region) {
    result = getCountriesByRegion(region);
  } else {
    result = getAllCountries();
  }

  res.json(result);
});

router.get("/:name", (req, res) => {
  const country = getCountryByName(req.params.name);

  if (!country) {
    return res.status(404).json({
      message: "Country not found"
    });
  }

  res.json(country);
});

export default router;