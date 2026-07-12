require('dotenv').config();
const Sequelize = require('sequelize');

const db = new Sequelize(process.env.DATABASE_URL || 'mysql://root:SgmJlxJwRnrCIIfBUMCEOoqwAKZPcCYf@tokaido.proxy.rlwy.net:36171/railway', {
  dialect: 'mysql',
  logging: false,
});

module.exports = db;