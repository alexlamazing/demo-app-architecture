import express from "express";
import { getCurrentWeatherReport, getPlaceTemperatureFromReport } from "../utils";

const router = express.Router();

router.get("/health", (_req, res) => {
  res.type("text/plain").send("OK");
});

const greetings: Record<string, (name: string) => string> = {
  en: (name: string) => `Hello, ${name}! Welcome to Hong Kong.`,
  es: (name: string) => `¡Hola, ${name}! Bienvenidos a Hong Kong.`,
  fr: (name: string) => `Bonjour, ${name}! Bienvenue à Hong Kong.`,
  zhHk: (name: string) => `${name}聽我講，一齊企硬 唔take嘢`,
};

router.get("/api/greet", (req, res) => {
  const name = req.query.name;
  const language = req.query.language;

  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({
      error_message: "Missing or empty name",
    });
    return;
  }

  const lang =
    typeof language === "string" && language.trim() !== ""
      ? language
      : "en";
  const greetFn = greetings[lang] ?? greetings.en;
  const message = greetFn(name);

  res.json({ message });
});

router.get("/api/temperature", async (req, res) => {
  const place = req.query.place;
  if (typeof place !== "string" || place.trim() === "") {
    res.status(400).json({
      error_message: "Missing or empty place query parameter.",
    });
    return;
  }

  const report = await getCurrentWeatherReport();

  if (!report) {
    res.status(502).json({
      error_message: `Failed to retrieve weather report for ${place}.`,
    });
    return;
  }

  const temperature = await getPlaceTemperatureFromReport(place, report);

  if (!temperature) {
    res.status(404).json({
      error_message: `Temperature data for ${place} is not available. Please check the place name and try again.`,
    });
    return;
  }

  res.json({
    temperature: temperature,
  });
});

export default router;
