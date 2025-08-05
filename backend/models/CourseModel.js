const dbCon = require('../database/db')

class Course {

  getAllCourses(callback) {
    const conn = dbCon()
    conn.connect((err) => {
      if (err)
        callback(false)
      else {
        conn.query('SELECT * FROM `course` ', (err, results) => {
          conn.end()
          if (err) {
            console.log(err)
            callback({ status: false, msg: err.message })
          } else
            callback({ status: true, course: results })
        });
      }
    })
  }

  // express copy
  // addCourse(data, callback) {
  //   var conn = dbCon()
  //   conn.connect((err) => {
  //     if (err)
  //       callback(false)
  //     else {
  //       conn.query("insert into course(course_title,description,active_status,image) value(?,?,?,?)", [data.course_title, data.description, data.active_status, data.image], (err, result) => {
  //         conn.end()
  //         if (err) {
  //           console.log(err)
  //           callback({ status: false, msg: err.message })
  //         }
  //         else {
  //           data.course_id = result.insertId;
  //           callback({ status: true, data: result })
  //           console.log(data)
  //         }
  //       });
  //     }
  //   })
  // }

  addCourse(course, callback) {
    const conn = dbCon()
    conn.connect((err) => {
      if (err)
        callback(false)
      else {
        conn.query('INSERT INTO `course` SET ? ', course, (err, results) => {

          conn.end()
          if (err)
            callback({ status: false, msg: err.message })
          else
            callback({ status: true, data: results })
        });
      }
    })
    console.log("course", course)

  }

  getAllCoursesList(callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM `course` ', (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, course: results })
    });

  }

  getCoursesById(course_id, callback) {
    const conn = dbCon()
    conn.query(
      "SELECT * FROM `course` WHERE `course_id` = ? ;",
      course_id, (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, data: results })

      });

  }
  courseById(course_id, callback) {
    const conn = dbCon()
    conn.query("SELECT * FROM `course` WHERE `course_id` = '?' ;",
      course_id, (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, data: results })

      });
  }

  // updatecourse(data,callback){
  //   const conn = dbCon()
  //   conn.query("update course set course_title=?,description=?,active_status=? where course_id=?",
  //   data,(err,results)=>{
  //     conn.end()
  //     if (err)
  //         callback({ status: false, msg: err.message })
  //       else
  //         callback({ status: true, data: results })
  //   }
  //   )
  // }


  // updatecourse(data, callback) {
  //   var connection = dbCon()
  //   connection.connect((err) => {
  //     if (err)
  //       callback(false)
  //     else {
  //       console.log("Connection Success !")
  //       connection.query("update course set course_title=?,description=?,active_status=? where course_id=?",
  //         [data.course_title, data.description, data.active_status, data.course_id], (err, result) => {

  //           if (err) {
  //             console.log(err)
  //             callback({ status: false, msg: err.message })
  //           }
  //           else {
  //             callback({ status: true, data: result, message: "record update for course!" })
  //             console.log("record update")
  //           }
  //         });
  //     }
  //   })
  // }

  // updateImage(data, callback) {
  //   var connection = dbCon()
  //   connection.connect((err) => {
  //     if (err)
  //       callback(false)
  //     else {
  //       console.log("Connection Success")
  //       connection.query("update course set image=? where course_id=?", [data.image, data.course_id], (err, result) => {
  //         if (err) {
  //           console.log(err)
  //           callback({ status: false, msg: err.message })
  //         }
  //         else {
  //           callback(true, { data, message: "record update for image !" })

  //           console.log("record update for image", data)
  //           console.log("record update")
  //         }
  //       });

  //     }
  //   })
  // }


  // updateCourse(data, callback) {
  //   var connection = dbCon();
  //   connection.connect((err) => {
  //     if (err) {
  //       console.log(err);
  //       callback({ status: false, msg: 'Failed to connect to the database.' });
  //     } else {
  //       console.log("Connection Success!");
  //       connection.query(
  //         "UPDATE course SET course_title=?, description=?, active_status=? WHERE course_id=?",
  //         [data.course_title, data.description, data.active_status, data.course_id],
  //         (err, result) => {
  //           if (err) {
  //             console.log(err);
  //             callback({ status: false, msg: 'Failed to update course.', error: err.message });
  //           } else if (result.affectedRows === 0) {
  //             callback({ status: false, msg: 'This course does not exist.' });
  //           } else {
  //             console.log("Record updated for course!");
  //             callback({ status: true, data: data, message: "Record updated for course!" });
  //           }
  //         }
  //       );
  //     }
  //   });
  // }

  // updateImage(data, callback) {
  //   if (!data.image) {
  //     callback({ status: false, msg: 'Image should not be empty.' });
  //     return;
  //   }

  //   var connection = dbCon();
  //   connection.connect((err) => {
  //     if (err) {
  //       console.log(err);
  //       callback({ status: false, msg: 'Failed to connect to the database.' });
  //     } else {
  //       console.log("Connection Success");
  //       connection.query(
  //         "UPDATE course SET image=? WHERE course_id=?",
  //         [data.image, data.course_id],
  //         (err, result) => {
  //           if (err) {
  //             console.log(err);
  //             callback({ status: false, msg: 'Failed to update image.', error: err.message });
  //           } else if (result.affectedRows === 0) {
  //             callback({ status: false, msg: 'This course does not exist.' });
  //           } else {
  //             console.log("Record updated for image", data);
  //             callback({ status: true, data: data, message: "Record updated for image!" });
  //           }
  //         }
  //       );
  //     }
  //   });
  // }

  updateCourse(course_id, data, callback) {
    var connection = dbCon();
    connection.connect((err) => {
      if (err) {
        console.log(err);
        callback({ status: false, msg: 'Failed to connect to the database.' });
      } else {
        console.log("Connection Success!");
        connection.query(
          "UPDATE course SET course_title=?, description=?, active_status=? WHERE course_id=?",
          [data.course_title, data.description, data.active_status, course_id],
          (err, result) => {
            if (err) {
              console.log(err);
              callback({ status: false, msg: 'Failed to update course.', error: err.message });
            } else if (result.affectedRows === 0) {
              callback({ status: false, msg: 'This course does not exist.' });
            } else {
              console.log("Record updated for course!");
              callback({ status: true, data: data, message: "Record updated for course!" });
            }
          }
        );
      }
    });
  }


  updateImage(course_id, image, callback) {
    var connection = dbCon();
    connection.connect((err) => {
      if (err) {
        console.log(err);
        callback({ status: false, msg: 'Failed to connect to the database.' });
      } else {
        console.log("Connection Success");
        connection.query(
          "UPDATE course SET image=? WHERE course_id=?",
          [image, course_id],
          (err, result) => {
            if (err) {
              console.log(err);
              callback({ status: false, msg: 'Failed to update image.', error: err.message });
            } else if (result.affectedRows === 0) {
              callback({ status: false, msg: 'This course does not exist.' });
            } else {
              console.log("Record updated for image", course_id);
              callback({ status: true, data: { course_id, image }, message: "Record updated for image!" });
            }
          }
        );
      }
    });
  }


  deleteCourse(course_id, callback) {
    const conn = dbCon();
    conn.query(
      "DELETE FROM `course` WHERE `course_id` = ?;",
      course_id,
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          if (results.affectedRows > 0) {
            callback({ status: true, message: "Course deleted successfully." });
          } else {
            callback({ status: false, msg: "Course not found." });
          }
        }
      }
    );
  }



}

module.exports = new Course;
