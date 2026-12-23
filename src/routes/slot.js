const router = require('express').Router();
const db = require('../config/db');

// TODO: tambahkan middleware verifikasi token Firebase setelah fitur login (Prakas) di-merge.

/**
 * GET /api/slot?lapangan_id=1&tanggal=2026-12-30
 *
 * Mengembalikan slot per jam untuk satu lapangan pada satu tanggal.
 * Slot dibuat otomatis saat pertama kali diminta (jam buka sampai jam tutup venue).
 *
 * Respons: [{ id, jam_mulai: "08:00", jam_selesai: "09:00", harga, status }]
 * status: tersedia | dipesan | diblokir
 */
router.get('/', async (req, res, next) => {
  try {
    const lapanganId = Number(req.query.lapangan_id);
    const tanggal = req.query.tanggal;

    if (!Number.isInteger(lapanganId) || lapanganId <= 0) {
      return res.status(400).json({ pesan: 'Parameter lapangan_id wajib berupa angka' });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal || '') || Number.isNaN(Date.parse(tanggal))) {
      return res.status(400).json({ pesan: 'Parameter tanggal harus berformat YYYY-MM-DD' });
    }

    // Data lapangan (tabel milik Andhika) + jam operasional venue
    const [lap] = await db.query(
      `SELECT l.harga_per_jam, v.jam_buka, v.jam_tutup
         FROM lapangan l
         JOIN venue v ON v.id = l.venue_id
        WHERE l.id = ? AND l.aktif = 1`,
      [lapanganId]
    );
    if (!lap.length) return res.status(404).json({ pesan: 'Lapangan tidak ditemukan' });
    const { harga_per_jam, jam_buka, jam_tutup } = lap[0];

    // Buat slot per jam bila belum ada. UNIQUE (lapangan_id, tanggal, jam_mulai)
    // membuat INSERT IGNORE aman dijalankan berulang dan oleh banyak pengguna sekaligus.
    const jam = (n) => String(n).padStart(2, '0') + ':00:00';
    const baris = [];
    for (let j = jam_buka; j < jam_tutup; j++) {
      baris.push([lapanganId, tanggal, jam(j), jam(j + 1), harga_per_jam]);
    }
    if (baris.length) {
      await db.query(
        'INSERT IGNORE INTO slot_jadwal (lapangan_id, tanggal, jam_mulai, jam_selesai, harga) VALUES ?',
        [baris]
      );
    }

    const [slot] = await db.query(
      `SELECT id,
              TIME_FORMAT(jam_mulai, '%H:%i')   AS jam_mulai,
              TIME_FORMAT(jam_selesai, '%H:%i') AS jam_selesai,
              harga, status
         FROM slot_jadwal
        WHERE lapangan_id = ? AND tanggal = ?
        ORDER BY jam_mulai`,
      [lapanganId, tanggal]
    );
    res.json(slot);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
