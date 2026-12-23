require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'FutsalGo' }));

// Semua endpoint ada di bawah /api (didaftarkan di src/routes/index.js)
app.use('/api', routes);

app.use((req, res) => res.status(404).json({ pesan: 'Endpoint tidak ditemukan' }));

// Penangkap error terakhir: respons seragam, detail hanya di log server
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ pesan: 'Terjadi kesalahan server' });
});

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => console.log(`FutsalGo API berjalan di http://localhost:${port}`));
}

module.exports = app;
