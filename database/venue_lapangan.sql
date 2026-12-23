-- Tabel venue dan lapangan (milik Andhika). Jalankan SEBELUM slot_jadwal.sql
CREATE DATABASE IF NOT EXISTS futsalgo;
USE futsalgo;

CREATE TABLE IF NOT EXISTS venue (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  nama      VARCHAR(100) NOT NULL,
  alamat    TEXT NOT NULL,
  jam_buka  TINYINT NOT NULL,  -- jam 0-23
  jam_tutup TINYINT NOT NULL,  -- jam 1-24
  rekening  VARCHAR(100),
  foto_url  VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS lapangan (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  venue_id      INT NOT NULL,
  nama          VARCHAR(50) NOT NULL,
  jenis_lantai  VARCHAR(50),
  harga_per_jam INT NOT NULL,
  fasilitas     TEXT,
  foto_url      VARCHAR(500),
  aktif         BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (venue_id) REFERENCES venue(id)
);

INSERT IGNORE INTO venue (id, nama, alamat, jam_buka, jam_tutup)
VALUES (1, 'FutsalGo Arena', 'Alamat contoh', 8, 23);
INSERT IGNORE INTO lapangan (id, venue_id, nama, jenis_lantai, harga_per_jam)
VALUES (1, 1, 'Lapangan A', 'Vinyl', 100000);