const dbCon = require("../database/db")

class CourseModule {

  addCoursesModules(course_modules, callback) {
    const conn = dbCon()
    conn.query("INSERT INTO `course_modules` SET ? ", course_modules, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({
          status: true, course_modules: results
        });

    })
  }

  getAllCoursesModule(callback) {
    const conn = dbCon()
    conn.query("SELECT course_module_id, course_id,module_id, course_title , c.description , module_title  FROM `course_modules` cm INNER JOIN course c ON cm.course=c.course_id INNER JOIN module m ON cm.module=m.module_id", (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({
          status: true, course_modules: results
        });
    })

  }

  getCourseModuleByCourseId(course_id, callback) {
    const conn = dbCon()
    conn.query("SELECT   module_id,module_title as module , m.description, m.active_status FROM `course_modules` cm INNER JOIN course c ON cm.course=c.course_id INNER JOIN module m ON cm.module=m.module_id WHERE course_id =? ",
      course_id, (err, results) => {
        conn.end()
        console.log(course_id)

        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({
            status: true, course_modules: results

          });

      })

  }

  getCourseModuleById(course_id) {
    return new Promise((resolve, reject) => {

      const conn = dbCon()
      conn.query("SELECT   module_id,module_title as module , m.description, m.active_status FROM `course_modules` cm INNER JOIN course c ON cm.course=c.course_id INNER JOIN module m ON cm.module=m.module_id WHERE course_id =? ",
        course_id, (err, results) => {
          conn.end()
          if (err)
            reject({ status: false, msg: err.message })
          else
            resolve({
              status: true, course_modules: results
            });

        })
    })
  }

  deleteCourseModule(course_module_id, callback) {
    const conn = dbCon();
    conn.query(
      "DELETE FROM `course_modules` WHERE `course_module_id` = ?;",
      course_module_id,
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          if (results.affectedRows > 0) {
            callback({ status: true, message: "Course_module deleted successfully." });
          } else {
            callback({ status: false, msg: "Course_module not found." });
          }
        }
      }
    );
  }

  // updateCourseModule(course_module_id, data, callback) {
  //   var connection = dbCon();
  //   connection.connect((err) => {
  //     if (err) {
  //       console.log(err);
  //       callback({ status: false, msg: 'Failed to connect to the database.' });
  //     } else {
  //       console.log("Connection Success!");
  //       connection.query(
  //         "UPDATE course_modules SET course=?, module=? WHERE course_module_id=?",
  //         [data.course, data.module, course_module_id], // Use module_id parameter here
  //         (err, result) => {
  //           if (err) {
  //             console.log(err);
  //             callback({ status: false, msg: 'Failed to update course_module.', error: err.message });
  //           } else if (result.affectedRows === 0) {
  //             callback({ status: false, msg: 'This module does not exist.' });
  //           } else {
  //             console.log("Record updated for course_module!");
  //             callback({ status: true, data: data, message: "Record updated for course_module!" });
  //           }
  //         }
  //       );
  //     }
  //   });
  // }

  updateCourseModule(course_module_id, data, callback) {
    var connection = dbCon();
    connection.connect((err) => {
      if (err) {
        console.log(err);
        callback({ status: false, msg: 'Failed to connect to the database.' });
      } else {
        console.log("Connection Success!");

        // Build the SQL query dynamically based on the provided data
        var query = "UPDATE course_modules SET";
        var params = [];

        if (data.course) {
          query += " course = ?";
          params.push(data.course);
        }

        if (data.module) {
          query += (params.length > 0 ? "," : "") + " module = ?";
          params.push(data.module);
        }

        query += " WHERE course_module_id = ?";

        params.push(course_module_id);

        connection.query(query, params, (err, result) => {
          if (err) {
            console.log(err);
            callback({ status: false, msg: 'Failed to update course_module.', error: err.message });
          } else if (result.affectedRows === 0) {
            callback({ status: false, msg: 'This module does not exist.' });
          } else {
            console.log("Record updated for course_module!");
            callback({ status: true, data: data, message: "Record updated for course_module!" });
          }
        });
      }
    });
  }

}




module.exports = new CourseModule;
