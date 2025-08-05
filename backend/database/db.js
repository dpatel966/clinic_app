
const mysql = require('mysql')

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'cbskilltest'
}
// const dbConfig = {
//   host: 'localhost',
//   user: 'root',
//   password: '',
//   database: 'cb_placementDB'
// }

function getConnection() {
  const connection = mysql.createConnection(dbConfig);

  return connection;
}
module.exports = getConnection
