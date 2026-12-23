const express = require('express');
const router = express.Router();
const { testGeminiConnection } = require('../services/geminiService');

router.get('/test-connection', async (req, res) => {
  try {
    const prompt =
      typeof req.query.prompt === 'string' && req.query.prompt.trim()
        ? req.query.prompt.trim()
        : 'Balas OK jika koneksi aktif.';

    const data = await testGeminiConnection(prompt);
    return res.status(200).json({ success: true, data });
  } catch (err) {
    const status = err.statusCode >= 400 && err.statusCode < 600 ? err.statusCode : 500;
    return res.status(status).json({ success: false, error: err.message });
  }
});

module.exports = router;
