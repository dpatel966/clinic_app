const Sequelize = require('sequelize');
const path = require('path');
const fs = require('fs');

// Database connection setup
const sequelize = new Sequelize('cbskilltest', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  logging:false
});

// Initialize the database object
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Load all models in the current directory (assuming your models are in the same directory)
fs.readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 && // Exclude hidden files
      file.slice(-3) === '.js' && // Only include .js files
      file !== path.basename(__filename) // Exclude the current file
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

// If your models have associations, you can initialize them here
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});
db.errorHendlar = (error) => {
  var errArr = error.errors;
  if (errArr != undefined && typeof errArr == 'object') {
    var arr = []
    for (let ear of errArr) {
      const { type, message } = ear;
      arr.push({ type, message })
    }
    return arr;
  }
}
// Test the database connection
try {
  sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

module.exports = db;
