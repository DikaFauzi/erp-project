const express = require('express');
const router = express.Router();
const pool = require('../db');

// Tambah expense
router.post('/add', async (req, res) => {
  const { user_id, amount, category, date } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO expense (user_id, amount, category, date) VALUES ($1, $2, $3, $4) RETURNING *',
      [user_id, amount, category, date]
    );
    res.status(201).json({ message: 'Expense berhasil ditambahkan', data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menambahkan expense' });
  }
});

// Ambil semua expense
router.get('/list', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM expense ORDER BY date DESC');
    res.status(200).json({ message: 'Daftar expense berhasil diambil', data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal mengambil expense' });
  }
});

// Update expense
router.put('/update/:id', async (req, res) => {
  const { id } = req.params;
  const { amount, category, date } = req.body;
  try {
    const result = await pool.query(
      'UPDATE expense SET amount=$1, category=$2, date=$3 WHERE id=$4 RETURNING *',
      [amount, category, date, id]
    );
    res.status(200).json({ message: 'Expense berhasil diupdate', data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal update expense' });
  }
});

// Hapus expense
router.delete('/delete/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM expense WHERE id=$1', [id]);
    res.status(200).json({ message: 'Expense berhasil dihapus' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal hapus expense' });
  }
});

module.exports = router;
