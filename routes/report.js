const express = require('express');
const router = express.Router();
const pool = require('../db');

// Endpoint summary laporan keuangan
router.get('/summary', async (req, res) => {
  try {
    const totalIncome = await pool.query('SELECT COALESCE(SUM(amount),0) AS total_income FROM income');
    const totalExpense = await pool.query('SELECT COALESCE(SUM(amount),0) AS total_expense FROM expense');

    const netProfit = parseFloat(totalIncome.rows[0].total_income) - parseFloat(totalExpense.rows[0].total_expense);

    res.status(200).json({
      total_income: totalIncome.rows[0].total_income,
      total_expense: totalExpense.rows[0].total_expense,
      net_profit: netProfit
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menghitung summary' });
  }
});

module.exports = router;
