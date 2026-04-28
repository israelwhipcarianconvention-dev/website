import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'acro_convation',
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function initDb() {
  const createTable = `
    CREATE TABLE IF NOT EXISTS registrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      full_name VARCHAR(255) NOT NULL,
      shirt_wanted BOOLEAN NOT NULL DEFAULT FALSE,
      shirt_size VARCHAR(20),
      mattress_needed BOOLEAN NOT NULL DEFAULT FALSE,
      terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
      status VARCHAR(50) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  await pool.query(createTable);
}

app.use(cors());
app.use(express.json());

app.post('/api/register', async (req, res) => {
  const {
    email,
    phone,
    fullName,
    shirtWanted = false,
    shirtSize = null,
    mattressNeeded = false,
    termsAccepted = false,
  } = req.body;

  if (!email || !phone || !fullName) {
    return res.status(400).json({ error: 'Missing required registration fields.' });
  }

  if (!termsAccepted) {
    return res.status(400).json({ error: 'Terms must be accepted.' });
  }

  if (shirtWanted && !shirtSize) {
    return res.status(400).json({ error: 'Shirt size is required when a shirt is requested.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO registrations (email, phone, full_name, shirt_wanted, shirt_size, mattress_needed, terms_accepted)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [email, phone, fullName, shirtWanted ? 1 : 0, shirtWanted ? shirtSize : null, mattressNeeded ? 1 : 0, termsAccepted ? 1 : 0]
    );

    return res.json({ success: true, registrationId: result.insertId });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Unable to save registration.' });
  }
});

app.get('/api/registrations', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM registrations ORDER BY created_at DESC');
    return res.json(rows);
  } catch (error) {
    console.error('Fetch registrations error:', error);
    return res.status(500).json({ error: 'Unable to load registrations.' });
  }
});

app.listen(PORT, async () => {
  try {
    await initDb();
    console.log(`Registration server listening on http://localhost:${PORT}`);
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  }
});
