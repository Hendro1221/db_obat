const express = require('express');
const cors = require('cors');

const app = express();
const obatRoutes = require('./routes/obatRoutes');

// Middleware
app.use(cors());
app.use(express.json());

// Route utama (biar tidak error di "/")
app.get('/', (req, res) => {
  res.send('API Informasi Obat Berjalan 🚀');
});

// Routes API
app.use('/api/obat', obatRoutes);

// Jalankan server
app.listen(5000, () => {
  console.log('Server running di http://localhost:5000');
});