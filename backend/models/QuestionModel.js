const dbCon = require('../database/db')

class Question {

  addQuestion(questions, callback) {
    const conn = dbCon()
    conn.query('INSERT INTO `questions` SET ? ', [questions], (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, questions: results })
    });
  }

  getAllQuestion(start, callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM `questions` limit 20 OFFSET ' + start + ';', (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, question: results })
    });
  }
  getQueById(ques_id, callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM `questions` WHERE `ques_id`=?', ques_id, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, ques: results })
    });
  }

  //view questiions for admin 
  getAllQuestionById(course_id, quesLevel, moduleId, callback) {
    const conn = dbCon()
    conn.query("SELECT course_id,moduleId,m.module_title as module ,q.ques_id,question,option1,option2,option3,option4,answer,q.active_status FROM `questions` q INNER JOIN module m ON q.moduleId=m.module_id INNER JOIN course WHERE course_id =? and quesLevel = ? and moduleId = ?;",
      [course_id, quesLevel, moduleId], (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, course: results })
      });
  }

  questionByModule(quesLevel, moduleId, callback) {
    const conn = dbCon()
    conn.query("SELECT moduleId,m.module_title as module ,q.ques_id,question,option1,option2,option3,option4,answer,q.active_status FROM `questions` q INNER JOIN module m ON q.moduleId=m.module_id WHERE quesLevel = ? and moduleId = ?;",
      [quesLevel, moduleId], (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, course: results })
      });
  }

  getQuestionById(quesLevel, moduleId, userid, callback) {
    const conn = dbCon()
    conn.query('SELECT m.module_title as module ,q.ques_id,question,option1,option2,option3,option4,answer,q.active_status FROM `questions` q INNER JOIN module m ON q.moduleId=m.module_id WHERE quesLevel=? and moduleId=? and ques_id NOT IN (SELECT ques_id FROM testAnswers  WHERE userid = ?) ORDER BY RAND() LIMIT 25',
      [quesLevel, moduleId, userid], (err, results) => {
        conn.end()
        console.log(quesLevel, moduleId)
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, question: results })
      });
  }



  deleteQuestion(ques_id, callback) {
    const conn = dbCon();
    conn.query(
      "DELETE FROM `questions` WHERE `ques_id` = ?;",
      ques_id,
      (err, results) => {
        conn.end();
        if (err) {
          callback({ status: false, msg: err.message });
        } else {
          if (results.affectedRows > 0) {
            callback({ status: true, message: "question deleted successfully." });
          } else {
            callback({ status: false, msg: "question not found." });
          }
        }
      }
    );
  }

  // updateQuestions(ques_id, data, callback) {
  //   var connection = dbCon();
  //   connection.connect((err) => {
  //     if (err) {
  //       console.log(err);
  //       callback({ status: false, msg: 'Failed to connect to the database.' });
  //     } else {
  //       console.log("Connection Success!");
  //       connection.query(
  //         "UPDATE questions SET moduleId=?, quesLevel=? , question=? ,option1=?,option2=?,option3=?,option4=?,answer=?,active_status=? WHERE ques_id=?",
  //         [data.moduleId, data.quesLevel, data.question, data.option1, data.option2, data.option3, data.option4, data.answer, data.active_status, ques_id], // Use module_id parameter here
  //         (err, result) => {
  //           if (err) {
  //             console.log(err);
  //             callback({ status: false, msg: 'Failed to update questions.', error: err.message });
  //           } else if (result.affectedRows === 0) {
  //             callback({ status: false, msg: 'This question does not exist.' });
  //           } else {
  //             console.log("Record updated for questions!");
  //             callback({ status: true, data: data, message: "Record updated for questions!" });
  //           }
  //         }
  //       );
  //     }
  //   });
  // }




  updateQuestions(ques_id, data, callback) {
    var connection = dbCon();
    connection.connect((err) => {
      if (err) {
        console.log(err);
        callback({ status: false, msg: 'Failed to connect to the database.' });
      } else {
        console.log("Connection Success!");

        // Build the SQL query dynamically based on the provided data
        var query = "UPDATE questions SET";
        var params = [];

        if (data.moduleId) {
          query += " moduleId = ?";
          params.push(data.moduleId);
        }

        if (data.quesLevel) {
          query += (params.length > 0 ? "," : "") + " quesLevel = ?";
          params.push(data.quesLevel);
        }

        if (data.question) {
          query += (params.length > 0 ? "," : "") + " question = ?";
          params.push(data.question);
        }

        if (data.option1) {
          query += (params.length > 0 ? "," : "") + " option1 = ?";
          params.push(data.option1);
        }

        if (data.option2) {
          query += (params.length > 0 ? "," : "") + " option2 = ?";
          params.push(data.option2);
        }

        if (data.option3) {
          query += (params.length > 0 ? "," : "") + " option3 = ?";
          params.push(data.option3);
        }

        if (data.option4) {
          query += (params.length > 0 ? "," : "") + " option4 = ?";
          params.push(data.option4);
        }

        if (data.answer) {
          query += (params.length > 0 ? "," : "") + " answer = ?";
          params.push(data.answer);
        }

        if (data.active_status) {
          query += (params.length > 0 ? "," : "") + " active_status = ?";
          params.push(data.active_status);
        }

        query += " WHERE ques_id = ?";
        params.push(ques_id);

        connection.query(query, params, (err, result) => {
          if (err) {
            console.log(err);
            callback({ status: false, msg: 'Failed to update questions.', error: err.message });
          } else if (result.affectedRows === 0) {
            callback({ status: false, msg: 'This question does not exist.' });
          } else {
            console.log("Record updated for questions!");
            callback({ status: true, data: data, message: "Record updated for questions!" });
          }
        });
      }
    });
  }
}







module.exports = new Question
