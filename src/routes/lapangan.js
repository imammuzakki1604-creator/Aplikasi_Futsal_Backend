const router = require('express').Router();
const db = require('../config/db');

// GET /api/lapangan : daftar lapangan aktif
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.query(
      `SELECT id, venue_id, nama, jenis_lantai, harga_per_jam, fasilitas, foto_url
         FROM lapangan
        WHERE aktif = 1
        ORDER BY nama`
    );
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

module.exports = router;