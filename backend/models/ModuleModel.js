const dbCon = require('../database/db')
class Modules {

  addModules(modules, callback) {
    const conn = dbCon()
    conn.query("INSERT INTO `module` SET ? ", modules, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, data: results })
    })
  }

  getAllModules(callback) {
    const conn = dbCon()
    conn.query("SELECT * FROM `module`", (err, results) => {
      conn.end()
      if (err) callback({ status: false, msg: err.message })
      else
        callback({ status: true, module: results })
    });
  }


  getModuleById(module_id, callback) {
    const conn = dbCon()
    conn.query("SELECT * FROM `module` WHERE `module_id` = ?;", module_id, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, data: results })
    });
  }

  deleteModule(module_id, callback) {
    const conn = dbCon();
    conn.query(
      "DELETE FROM `module` WHERE `module_id` = ?;",
      module_id,
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          if (results.affectedRows > 0) {
            callback({ status: true, message: "Module deleted successfully." });
          } else {
            callback({ status: false, msg: "Module not found." });
          }
        }
      }
    );
  }


  // updateModule(module_id, data, callback) {
  //   var connection = dbCon();
  //   connection.connect((err) => {
  //     if (err) {
  //       console.log(err);
  //       callback({ status: false, msg: 'Failed to connect to the database.' });
  //     } else {
  //       console.log("Connection Success!");
  //       connection.query(
  //         "UPDATE module SET module_title=?, description=?, active_status=? WHERE module_id=?",
  //         [data.module_title, data.description, data.active_status, module_id], // Use module_id parameter here
  //         (err, result) => {
  //           if (err) {
  //             console.log(err);
  //             callback({ status: false, msg: 'Failed to update module.', error: err.message });
  //           } else if (result.affectedRows === 0) {
  //             callback({ status: false, msg: 'This module does not exist.' });
  //           } else {
  //             console.log("Record updated for module!");
  //             callback({ status: true, data: data, message: "Record updated for module!" });
  //           }
  //         }
  //       );
  //     }
  //   });
  // }


  updateModule(module_id, data, callback) {
    var connection = dbCon();
    connection.connect((err) => {
      if (err) {
        console.log(err);
        callback({ status: false, msg: 'Failed to connect to the database.' });
      } else {
        console.log("Connection Success!");
        const { module_title, description, active_status } = data;

        // Build the SQL query dynamically based on the provided fields
        let query = "UPDATE module SET";
        const params = [];

        if (module_title !== undefined) {
          if (module_title === '') {
            callback({ status: false, msg: 'Module title should not be empty.' });
            return;
          }
          query += " module_title=?,";
          params.push(module_title);
        }
        if (description !== undefined) {
          if (description === '') {
            callback({ status: false, msg: 'Description should not be empty.' });
            return;
          }
          query += " description=?,";
          params.push(description);
        }
        if (active_status !== undefined) {
          query += " active_status=?,";
          params.push(active_status);
        }

        // Check if no fields are being updated
        if (params.length === 0) {
          callback({ status: false, msg: 'No valid fields provided for update.' });
          return;
        }

        // Remove the trailing comma from the query
        query = query.slice(0, -1);

        // Append the WHERE clause to update the specific module
        query += " WHERE module_id=?";
        params.push(module_id);

        connection.query(query, params, (err, result) => {
          if (err) {
            console.log(err);
            callback({ status: false, msg: 'Failed to update module.', error: err.message });
          } else if (result.affectedRows === 0) {
            callback({ status: false, msg: 'This module does not exist.' });
          } else {
            console.log("Record updated for module!");
            callback({ status: true, data: data, message: "Record updated for module!" });
          }
        });
      }
    });
  }
}


module.exports = new Modules;
