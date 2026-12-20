
const { Pool } = require("pg");
require("dotenv").config();

const databaseUrl = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString: databaseUrl ? databaseUrl.split("?")[0] : undefined,
  ssl: {
    rejectUnauthorized: false
  }
});

const initializeDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS analyses (
        id SERIAL PRIMARY KEY,
        resume_text TEXT,
        job_description TEXT,
        result JSONB,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    await pool.query(`
      ALTER TABLE analyses
      ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_analyses_user_created
      ON analyses(user_id, created_at DESC)
    `);

    console.log("✅ PostgreSQL connected");
    console.log("✅ Users and analyses tables ready");
  } catch (error) {
    console.error("❌ DB initialization error:", error.message);
  }
};

initializeDatabase();

module.exports = pool;
