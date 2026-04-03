-- Activate/connect to database: db_obat
-- Run this script in pgAdmin or VSCode PostgreSQL client after connecting to 'postgres' server (localhost:5432)
-- Ensure database 'db_obat' exists (CREATE DATABASE db_obat; if not)

-- Create table if not exists
CREATE TABLE IF NOT EXISTS obat (
    id SERIAL PRIMARY KEY,
    nama_obat VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    dosis VARCHAR(50),
    harga INTEGER NOT NULL,
    kategori VARCHAR(50),
    stok INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data (optional)
INSERT INTO obat (nama_obat, deskripsi, dosis, harga, kategori, stok) VALUES 
('Paracetamol', 'Penurun demam', '500mg', 5000, 'Tablet', 100)
ON CONFLICT (id) DO NOTHING;

-- Verify: SELECT * FROM obat;
