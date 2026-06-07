const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'profit_db',
  password: '12345678', // ganti sesuai password kamu
  port: 5432
});

module.exports = pool;
