import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required for Drizzle commands.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: [
    "./src/db/schema.ts",
    "./src/db/content-schema.ts",
    "./src/db/assessment-schema.ts",
  ],
  dbCredentials: { url: databaseUrl },
  out: "./drizzle",
});
