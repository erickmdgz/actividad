const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Hola, Mundo!');
});

app.get('/name/:name', (req, res) => {
  res.send(`Hola, ${req.params.name}!`);
});

module.exports = app;
