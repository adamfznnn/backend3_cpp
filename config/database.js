const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: 3306, // Paksa ke port 3306
    logging: console.log, // Aktifkan log sementara untuk lihat error detail
    dialectOptions: {
      connectTimeout: 60000 // Beri waktu tunggu lebih lama (60 detik)
    }
  }
);

module.exports = sequelize;