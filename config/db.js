const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'db_obat',
  password: 'hendro012', // SAMAKAN dengan pgAdmin
  port: 5432,
});

module.exports = pool;

pool.connect((err, client, release) => {
  if (err) {
    return console.error('Koneksi gagal ❌', err.stack);
  }
  console.log('Database terhubung ✅');
  release();
});