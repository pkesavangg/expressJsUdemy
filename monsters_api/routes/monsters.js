const { Router } = require('express');
const router = Router();
const { host, user, port, password, database } = require('../secrets/db.configuration');
const { Pool } = require('pg');
const pool = new Pool({ host, user, port, password, database });
// monster post

router.post('/', async (req, res, next) => {
  try {
    const { name, personality } = req.body;
    console.log(name, personality, "post monster");
    const insertRes = await pool.query('INSERT INTO public.monsters (name, personality) VALUES ($1, $2)', [name, personality]);
    console.log(insertRes.rows, "insert monster");
    res.redirect('/monsters');
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, personality } = req.body;
    const keys = Object.keys(req.body);
    const values = Object.values(req.body);
    const updateFields = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const updateRes = await pool.query(`UPDATE public.monsters SET ${updateFields} WHERE id = $${keys.length + 1}`, [...values, id]);   
    console.log(updateRes.rows, "update monster");
    res.redirect('/monsters');
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleteRes = await pool.query('DELETE FROM public.monsters WHERE id = $1', [id]);
    res.redirect('/monsters');
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const selectRes = await pool.query('SELECT * FROM public.monsters ORDER BY id ASC');
    res.json(selectRes.rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const selectRes = await pool.query('SELECT * FROM public.monsters WHERE id = $1', [id]);
    res.json(selectRes.rows);
  } catch (err) {
    next(err);
  }
});
module.exports = router;