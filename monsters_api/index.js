const { Pool } = require('pg');
const bodyParser = require('body-parser');
const { host, user, port, password, database } = require('./secrets/db.configuration'); 
const monstersRouter = require('./routes/monsters');
const habitatsRouter = require('./routes/habitats');
const livesRouter = require('./routes/lives');

const express = require('express');
const app = express();
app.use(express.json());
app.use(bodyParser.json());

app.use('/monsters', monstersRouter);
app.use('/habitats', habitatsRouter);
app.use('/lives', livesRouter);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
