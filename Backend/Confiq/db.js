require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const { Sequelize } = require('sequelize');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing from Backend/.env');
}

const db = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'mysql',
  logging: false,
});

 

module.exports = db;
