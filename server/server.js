const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3001;

const pool = mysql.createPool({
  host: 'mysql-techm.alwaysdata.net',
  user: 'techm',
  password: 'pkAA@1943tech',
  database: 'techm_2025',
});

app.get('/health', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    res.status(200).send('Database connected');
  } catch (error) {
    res.status(500).send('Database connection failed');
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
