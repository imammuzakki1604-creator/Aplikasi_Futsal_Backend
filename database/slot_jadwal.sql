-- Tabel slot_jadwal (milik Imam). Jalankan SETELAH tabel lapangan (Andhika) ada.
USE futsalgo;

CREATE TABLE IF NOT EXISTS slot_jadwal (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  lapangan_id INT NOT NULL,
  tanggal     DATE NOT NULL,
  jam_mulai   TIME NOT NULL,
  jam_selesai TIME NOT NULL,
  harga       INT NOT NULL,
  status      ENUM('tersedia','dipesan','diblokir') NOT NULL DEFAULT 'tersedia',
  booking_id  INT NULL,  -- terisi saat slot dipesan (fitur booking, minggu 2)
  -- mencegah satu jam pada satu lapangan tercatat dua kali
  UNIQUE KEY uq_slot (lapangan_id, tanggal, jam_mulai),
  CONSTRAINT fk_slot_lapangan FOREIGN KEY (lapangan_id) REFERENCES lapangan(id)
);

-- Ditambahkan nanti, saat tabel booking dibuat:
-- ALTER TABLE slot_jadwal
--   ADD CONSTRAINT fk_slot_booking FOREIGN KEY (booking_id) REFERENCES booking(id);
