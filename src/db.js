const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'theworldbook',
  password: process.env.DB_PASS || 'tu_password',
  port: process.env.DB_PORT || 5432,
});

module.exports = pool;
