import express from 'express';
import pg from 'pg'
const { Pool } = pg

// Express is the server instancing
// pg is the access to the PG server

// PG
const pool = new Pool()
// const client = pool.connect()

// EXPRESS
const app = express();
const port = 3000;

app.get('/api/items', async (req, expressResponse) =>  {
  const res = await pool.query('SELECT * FROM items')
  expressResponse.send(res.rows)
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

 