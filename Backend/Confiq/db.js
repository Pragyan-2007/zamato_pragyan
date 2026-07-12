const Sequelize = require('sequelize');

const db = new Sequelize('zamato_db', 'root', 'Ravi@2007', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

 

module.exports = db;