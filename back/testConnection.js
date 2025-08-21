// testConnection.js
const pool = require('./src/models/db');

pool.query('SELECT NOW()')
  .then(res => {
    console.log('Conexão OK:', res.rows[0]);
    pool.end();
  })
  .catch(err => {
    console.error('Erro na conexão:', err);
    pool.end();
  });
