const { Pool } = require("pg");
require("dotenv").config();

const databaseUrl = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString: databaseUrl ? databaseUrl.split("?")[0] : databaseUrl,
  ssl: { rejectUnauthorized: false }
});

pool.connect()
  .then(() => {
    console.log("✅ PostgreSQL connected");
    return pool.query(`
      CREATE TABLE IF NOT EXISTS analyses (
        id SERIAL PRIMARY KEY,
        resume_text TEXT,
        job_description TEXT,
        result JSONB,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
  })
  .then(() => console.log("✅ Table ready"))
  .catch((err) => console.error("❌ DB error:", err.message));

module.exports = pool;