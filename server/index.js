import express from "express";
import cors from "cors";

import countriesRouter from "./routes/countries.js";

import { loadCountries } from "./services/countryService.js";

const app = express();

app.use(cors());

await loadCountries();

app.use("/api/countries", countriesRouter);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});