import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

try {
  for (const name of ["1AC", "2AC", "3AC"]) {
    await pool.query(
      `INSERT INTO levels (name)
       VALUES ($1)
       ON CONFLICT (name) DO UPDATE SET updated_at = now()`,
      [name],
    );
  }

  console.log("Academic levels seeded: 1AC, 2AC, 3AC.");
  console.log("Curriculum paths and subject catalog are intentionally not seeded here.");
} finally {
  await pool.end();
}
