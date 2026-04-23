import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// force load .env from backend root
dotenv.config({ path: path.join(__dirname, "../.env") });

import app from "./app.js";
import { connectDB } from "./config/db.js";

console.log("GEMINI KEY:", process.env.GEMINI_API_KEY ? "LOADED" : "NOT LOADED");
console.log("GEMINI MODEL:", process.env.GEMINI_MODEL || "gemini-1.5-flash");

connectDB();

app.listen(process.env.PORT || 5000, () =>
  console.log("Server running on port", process.env.PORT || 5000)
);
