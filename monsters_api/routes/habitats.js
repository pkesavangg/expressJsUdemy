const { Router } = require('express');
const router = Router();
const { host, user, port, password, database } = require('../secrets/db.configuration');
const { Pool } = require('pg');
const pool = new Pool({ host, user, port, password, database });

router.get('/', async (req, res, next) => {
  try {
    const selectRes = await pool.query('SELECT * FROM public.habitats ORDER BY id ASC');
    res.json(selectRes.rows);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, climate, temperature } = req.body;
    const insertRes = await pool.query('INSERT INTO public.habitats (name, climate, temperature) VALUES ($1, $2, $3)', [name, climate, temperature]);
    console.log(insertRes.rows, "insert habitat");
    res.redirect('/habitats');
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, climate, temperature } = req.body;
    const keys = Object.keys(req.body);
    const values = Object.values(req.body);
    const updateFields = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const updateRes = await pool.query(`UPDATE public.habitats SET ${updateFields} WHERE id = $${keys.length + 1}`, [...values, id]);
    console.log(updateRes.rows, "update habitat");
    res.redirect('/habitats');
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleteRes = await pool.query('DELETE FROM public.habitats WHERE id = $1', [id]);
    console.log(deleteRes.rows, "delete habitat");
    res.redirect('/habitats');
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const selectRes = await pool.query('SELECT * FROM public.habitats WHERE id = $1', [id]);
    res.json(selectRes.rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;