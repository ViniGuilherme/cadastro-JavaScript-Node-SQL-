// Instalar: npm init -y && npm install express sqlite3
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

// Conectar/criar o banco SQLite
const dbPath = path.join(__dirname, 'clientes.db');
const db = new sqlite3.Database(dbPath);

// Criar tabela se não existir
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS clientes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    idade INTEGER
  )`);
});

// Rota para listar clientes
app.get('/clientes', (req, res) => {
  db.all('SELECT * FROM clientes', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Rota para adicionar cliente
app.post('/clientes', (req, res) => {
  const { nome, idade } = req.body;
  db.run('INSERT INTO clientes (nome, idade) VALUES (?, ?)', [nome, idade], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.sendStatus(200);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});