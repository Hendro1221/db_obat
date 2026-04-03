const pool = require('../config/db');

// GET semua data
exports.getAllObat = async (req, res) => {
  const result = await pool.query('SELECT * FROM obat');
  res.json(result.rows);
};

// GET by ID
exports.getObatById = async (req, res) => {
  const { id } = req.params;
  const result = await pool.query('SELECT * FROM obat WHERE id = $1', [id]);
  res.json(result.rows[0]);
};

// POST
exports.createObat = async (req, res) => {
  const { nama_obat, deskripsi, dosis, harga } = req.body;
  const result = await pool.query(
    'INSERT INTO obat (nama_obat, deskripsi, dosis, harga) VALUES ($1,$2,$3,$4) RETURNING *',
    [nama_obat, deskripsi, dosis, harga]
  );
  res.json(result.rows[0]);
};

// PUT
exports.updateObat = async (req, res) => {
  const { id } = req.params;
  const { nama_obat, deskripsi, dosis, harga } = req.body;

  const result = await pool.query(
    'UPDATE obat SET nama_obat=$1, deskripsi=$2, dosis=$3, harga=$4 WHERE id=$5 RETURNING *',
    [nama_obat, deskripsi, dosis, harga, id]
  );

  res.json(result.rows[0]);
};

// DELETE
exports.deleteObat = async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM obat WHERE id=$1', [id]);
  res.json({ message: 'Data berhasil dihapus' });
};