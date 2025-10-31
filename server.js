import express from 'express';
import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();
const app = express();

//=========================================================//
//  DATABASE

const { Pool } = pkg;
const database = new Pool({ connectionString: process.env.DATABASE_URL });

database.connect()
.then(() => console.log('Connected to PostgreSQL: ', process.env.DATABASE_URL))
.catch(err => console.error('DBConnection error: ', err));


//DB Test
app.get('/api/test', async (req, res) => {
  const result = await database.query('SELECT NOW()');
  res.json(result);
});


//=========================================================//
//  WEB-SERVER

app.use(express.static('.'));

app.listen(3000, () => console.log('Server running on port 3000'));