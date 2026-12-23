# FutsalGo Backend

REST API (Node.js + Express + MySQL).

## Menjalankan
1. Pasang Node.js 20+ dan MySQL (XAMPP boleh).
2. Buat database: `CREATE DATABASE futsalgo CHARACTER SET utf8mb4;`
3. Jalankan file di `database/` sesuai urutan tabel (users, venue, lapangan dulu, lalu yang lain).
4. `cp .env.example .env` lalu isi `DB_PASSWORD`. **File `.env` tidak boleh di-commit.**
5. `npm install`
6. `npm run dev`, lalu buka http://localhost:3000/api/health

## Struktur
```
src/
  app.js            titik masuk server
  config/db.js      koneksi MySQL (pool)
  routes/
    index.js        daftar route (tiap anggota menambah satu baris)
    slot.js         GET /api/slot
database/           skrip SQL per tabel
```

## Aturan
- Respons error selalu `{ "pesan": "..." }`.
- Nama tabel dan kolom mengikuti proposal (snake_case).
- Satu orang satu file route, supaya jarang bentrok di Git.

## Endpoint
| Method | URL | Pemilik | Keterangan |
|---|---|---|---|
| GET | /api/health | - | cek server |
| GET | /api/slot?lapangan_id=&tanggal=YYYY-MM-DD | Imam | slot per jam |
