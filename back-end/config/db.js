// config/db.js
const mysql = require('mysql2');
require('dotenv').config(); // Charge les variables du fichier .env

// Création du pool de connexion
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10, // Maximum de 10 connexions simultanées
    queueLimit: 0
});

// Exportation du pool sous forme de Promise pour utiliser async/await
module.exports = pool.promise();