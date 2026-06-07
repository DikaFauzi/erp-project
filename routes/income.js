const express = require('express');
const router = express.Router();
const pool = require('../db');

// Tambah income
router.post('/add', async (req, res) => {
  const { user_id, amount, source, date } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO income (user_id, amount, source, date) VALUES ($1, $2, $3, $4) RETURNING *',
      [user_id, amount, source, date]
    );
    res.status(201).json({ message: 'Income berhasil ditambahkan', data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menambahkan income' });
  }
});

// Ambil semua income
router.get('/list', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM income ORDER BY date DESC');
    res.status(200).json({ message: 'Daftar income berhasil diambil', data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal mengambil income' });
  }
});

// Update income
router.put('/update/:id', async (req, res) => {
  const { id } = req.params;
  const { amount, source, date } = req.body;
  try {
    const result = await pool.query(
      'UPDATE income SET amount=$1, source=$2, date=$3 WHERE id=$4 RETURNING *',
      [amount, source, date, id]
    );
    res.status(200).json({ message: 'Income berhasil diupdate', data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal update income' });
  }
});

// Hapus income
router.delete('/delete/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM income WHERE id=$1', [id]);
    res.status(200).json({ message: 'Income berhasil dihapus' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal hapus income' });
  }
});

module.exports = router;
