const dbCon = require('../database/db')


class User {
  getAllUser(callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM `user` ', (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, user: results })
    });
  }

  RegisterUser(user, callback) {
    const conn = dbCon()
    conn.query('INSERT INTO user SET ?', user, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, message: "please check your details..!" })
      else {
        const insertId = results.insertId; // Get the inserted user's ID
        callback({ status: true, data: { insertId }, results });
        console.log(insertId)
        // callback({ status: true, data: results })
      }
    });
  }




  // findUserByEmail(email, callback) {
  //   const conn = dbCon()
  //   conn.query('SELECT * FROM `user` WHERE email= ?', email, (err, results) => {
  //     conn.end()
  //     if (err)
  //       callback({ status: false, msg: err.message })
  //     else
  //       callback({ status: true, data: results })
  //   });
  // }

  findUserByEmail(email, callback) {
    const conn = dbCon();
    conn.query('SELECT userid,name,education,contact,email,role,favstatus FROM `user` WHERE email= ?', email, (err, results) => {
      conn.end();
      if (err) {
        console.error("Error executing query:", err);
        callback({ status: false, msg: err.message });
      } else {
        callback({ status: true, data: results });
      }
    });
  }

  findUserByEmailForgot(email, callback) {
    const conn = dbCon();
    conn.query('SELECT * FROM `user` WHERE email= ?', email, (err, results) => {
      conn.end();
      if (err) {
        console.error("Error executing query:", err);
        callback({ status: false, msg: err.message });
      } else {
        callback({ status: true, data: results });
      }
    });
  }


  findUserByMobile(contact, callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM `user` WHERE contact = ?', contact, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, data: results })
    });
  }


  findUserByEmailOrMobile(email, contact, callback) {
    const conn = dbCon();
    const query = 'SELECT * FROM `user` WHERE email = ? OR contact = ?';
    const values = [email, contact];

    conn.query(query, values, (err, results) => {
      conn.end();

      if (err) {
        callback({ status: false, msg: err.message });
      } else {
        callback({ status: true, data: results });
      }
    });
  }

  // userModel.js
  updateUser(user, userid, callback) {
    const conn = dbCon();
    conn.query(
      'UPDATE user SET ? WHERE userid = ? ',
      [user, userid],
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          callback({ status: true, data: results });
        }
      }
    );
  }

  LoginUser(email, password, callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM user WHERE email = ? and password = ?', [email, password], (err, results) => {
      conn.end()
      console.log(email, password)
      if (err || results.length == 0)
        callback({ status: false, message: "You entered wrong Email or Password" })
      else
        callback({ status: true, data: results[0] }, console.log("login data", results))

    })
  }




  deleteUser(userid, callback) {
    const conn = dbCon();
    conn.query(
      "DELETE FROM `user` WHERE `userid` = ?;",
      userid,
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          if (results.affectedRows > 0) {
            callback({ status: true, message: "user deleted successfully." });
          } else {
            callback({ status: false, msg: "user not found." });
          }
        }
      }
    );
  }

  changeUserPass(userid, oldPassword, newPassword, callback) {
    const conn = dbCon();
    conn.query(
      "SELECT `password` FROM `user` WHERE `userid` = ?;",
      userid,
      (err, results) => {
        if (err) {
          conn.end();
          callback({ status: false, msg: err.message });
        } else {
          if (results.length > 0) {
            const savedPassword = results[0].password;
            if (savedPassword === oldPassword) {
              conn.query(
                "UPDATE `user` SET `password` = ? WHERE `userid` = ?;",
                [newPassword, userid],
                (err, results) => {
                  conn.end();
                  if (err) {
                    callback({ status: false, msg: err.message });
                  } else {
                    if (results.affectedRows > 0) {
                      callback({ status: true, message: "User password updated successfully." });
                    } else {
                      callback({ status: false, msg: "User not found." });
                    }
                  }
                }
              );
            } else {
              conn.end();
              callback({ status: false, msg: "Incorrect old password." });
            }
          } else {
            conn.end();
            callback({ status: false, msg: "User not found." });
          }
        }
      }
    );
  };


  updateUserRole(role, userid, callback) {
    const conn = dbCon();
    conn.query(
      'UPDATE user SET role=? WHERE userid = ? ',
      [role, userid],
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          callback({ status: true, data: results });
        }
      }
    );
  }


  verifyEmail(userId, vcode, callback) {
    const conn = dbCon();
    conn.query(
      'SELECT * FROM user WHERE userid = ? AND vcode = ?',
      [userId, vcode],
      (err, results) => {
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          if (results.length === 1) {
            conn.query(
              'UPDATE user SET email_verified = true WHERE userid = ?',
              [userId],
              (updateErr) => {
                conn.end();
                if (updateErr) {
                  callback({ status: false, msg: updateErr.message });
                } else {
                  callback({ status: true, msg: 'Email verification successful' });
                }
              }
            );
          } else {
            conn.end();
            callback({ status: false, msg: 'Invalid verification code' });
          }
        }
      }
    );
  }


  searchUsers(query, callback) {
    const conn = dbCon();
    const sqlQuery = 'SELECT userid, name, education, contact, email, role ,favstatus FROM `user` WHERE email LIKE ? OR name LIKE ? OR contact LIKE ?';
    const values = [`%${query}%`, `%${query}%`, `%${query}%`];

    conn.query(sqlQuery, values, (err, results) => {
      conn.end();
      if (err) {
        console.error("Error executing query:", err);
        callback({ status: false, msg: err.message });
      } else {
        callback({ status: true, data: results });
      }
    });
  }




  findUserById(userid, callback) {
    const conn = dbCon();
    conn.query('SELECT userid, name, education, contact, email, role, email_verified ,favstatus FROM `user` WHERE userid = ?', [userid], (err, results) => {
      conn.end();
      if (err) {
        console.error("Error executing query:", err);
        callback({ status: false, msg: err.message });
      } else {
        callback({ status: true, data: results });
      }
    });
  }



}




module.exports = new User;
