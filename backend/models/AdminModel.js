const util = require('util')
const getDB = require('../database/db')

var Admin = function (data) {
  this.email = data.email
  this.password = data.password
}

Admin.AdminRegister = async function (admin) {
  getDB(async db => {
    const query = util.promisify(db.query).bind(db)

    let data = await query('INSERT INTO admin SET ?', admin)
    return data

  })
}

Admin.AdminLogin = async function (email, password) {
  getDB(async db => {

    const query = util.promisify(db.query).bind(db)

    let data = await query(
      'SELECT * FROM admin WHERE email = ? and password = ?',
      [email, password]
    )
    return data
  })
}
module.exports = Admin
