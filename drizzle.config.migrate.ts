import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const directUrl = process.env.DIRECT_URL;

if (!directUrl) {
  throw new Error("DIRECT_URL is required for db:migrate, db:push and db:studio.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: [
    "./src/db/schema.ts",
    "./src/db/content-schema.ts",
    "./src/db/assessment-schema.ts",
  ],
  dbCredentials: { url: directUrl },
  out: "./drizzle",
});
