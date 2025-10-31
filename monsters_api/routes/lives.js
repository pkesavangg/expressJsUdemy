// Insert into lives(monster, habitat) values
// ('Fluffy', 'desert'),
// ('Noodles', 'forrest'),
// ('Rusty', 'mountain')

const { Router } = require('express');
const router = Router();
const { host, user, port, password, database } = require('../secrets/db.configuration');
const { Pool } = require('pg');
const pool = new Pool({ host, user, port, password, database });

router.get('/', async (req, res, next) => {
  try {
    const selectRes = await pool.query('SELECT * FROM public.lives ORDER BY monster ASC');
    res.json(selectRes.rows);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { monster, habitat } = req.body;
    const insertRes = await pool.query('INSERT INTO public.lives (monster, habitat) VALUES ($1, $2)', [monster, habitat]);
    console.log(insertRes.rows, "insert live");
    res.redirect('/lives');
  } catch (err) {
    next(err);
  }
});

router.get('/conditions', async (req, res, next) => {
  try {
    const selectRes = await pool.query('SELECT * FROM public.lives JOIN habitats ON habitats.name = lives.habitat');
    res.json(selectRes.rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;