const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.static(__dirname));

app.get('/api/trend', (req, res) => {
  const platform = req.query.platform;
  const trends = JSON.parse(fs.readFileSync('trends.json', 'utf-8'));
  const list = trends[platform] || [];
  const trend = list[Math.floor(Math.random() * list.length)];
  res.json(trend);
});

app.listen(3000, () => {
  console.log('✅ Сервер запущен на http://localhost:3000');
});