const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: '../.env' });

const app = express();
app.use(express.json());
console.log(process.env.PORT);

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'testdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

//function authorizeUser(req, res, next) {
//  const authHeader = req.headers['authorization'];
// if (!authHeader) {
//  return res.status(401).json({ error: 'Unauthorized access' });
//}

//const token = authHeader.split(' ')[1];
// if (token !== process.env.AUTH_TOKEN) {
//   return res.status(403).json({ error: 'Forbidden' });
// }
// next();
//}

//app.use(authorizeUser);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Hello T3chmetrica' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
