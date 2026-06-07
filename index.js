const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db'); // tambahkan ini untuk koneksi database
const incomeRoutes = require('./routes/income');
const expenseRoutes = require('./routes/expense');
const reportRoutes = require('./routes/report');

const app = express();
app.use(bodyParser.json());

// Gunakan route modular
app.use('/income', incomeRoutes);
app.use('/expense', expenseRoutes);
app.use('/report', reportRoutes);

app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
