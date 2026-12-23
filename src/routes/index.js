const router = require('express').Router();

// Setiap anggota menambah satu baris di sini untuk route miliknya, setelah branch-nya di-merge.
// Format JSON error di seluruh API: { "pesan": "..." }

// router.use('/users', require('./users'));         // Prakas
// router.use('/lapangan', require('./lapangan'));   // Andhika
router.use('/slot', require('./slot'));              // Imam
// router.use('/latihan', require('./latihan'));     // Adwa
// router.use('/evaluasi', require('./evaluasi'));   // Pradipta
// router.use('/ai', require('./ai'));               // Hamdani

module.exports = router;
