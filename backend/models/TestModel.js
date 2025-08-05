var dbCon = require('../database/db')

class Test {

  saveTestByUserId(test, callback) {
    const conn = dbCon()
    conn.query('INSERT INTO `test` SET ?', test, (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, test: results })
    });

  }

  saveTestAnswer(testanswers) {
    return new Promise((resolve, reject) => {

      const conn = dbCon()
      conn.query('INSERT INTO `testAnswers` SET ? ', testanswers, (err, results) => {
        conn.end()
        if (err)
          reject({ status: false, msg: err.message })
        else
          resolve({ status: true, testanswers: results })
      });
    })

    // }
    // saveTestAnswer(testanswers,callback) {
    //   const conn = dbCon()
    //   conn.query('INSERT INTO `testAnswers` SET ? ', testanswers, (err, results) => {
    //     conn.end()
    //     if (err)
    //       callback({ status: false, msg: err.message })
    //     else
    //       callback({ status: true, testanswers: results })
    //   });
  }

  getTestAnswer(userid, callback) {
    const conn = dbCon()
    conn.query('SELECT t.testid,t.quesLevel,m.module_title,t.totalQ ,t.date FROM `test` t inner join user u ON t.userid=u.userid inner join module m on t.moduleId=m.module_id WHERE t.userid= ?',
      userid, (err, results) => {
        console.log("testmodel", userid)
        conn.end()
        console.log("testmodel", userid)

        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, test: results })
      });
  }

  getAllTest(callback) {
    const conn = dbCon()
    conn.query('SELECT * FROM `test` ', (err, results) => {
      conn.end()
      if (err)
        callback({ status: false, msg: err.message })
      else
        callback({ status: true, test: results })
    });
  }

  getTestByTestId(testid, callback) {
    const conn = dbCon()
    conn.query('SELECT t.testid ,ta.ques_id,t.quesLevel,m.module_title, t.moduleId,q.question,q.option1,q.option2,q.option3,q.option4 ,ta.answer ,ta.correctAns ,ta.isright FROM `test` t inner join testAnswers ta on ta.testid=t.testid inner join questions q on ta.ques_id=q.ques_id inner join module m on t.moduleId = m.module_id Where t.testid= ? ',
      testid, (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, test: results })
      })
  }
  getTotalQuesByTestId(testid) {
    return new Promise((resolve, reject) => {

      const conn = dbCon()
      conn.query('SELECT *  FROM `testAnswers` Where `testid`=?',
        testid, (err, results) => {
          console.log(testid)
          conn.end()
          if (err)
            reject({ status: false, msg: err.message })
          else
            resolve({ status: true, totalQues: results }
              // console.log(totalQues)
            )
        })
    })

  }

  getTotalQuesByTest(testid, callback) {


    const conn = dbCon()
    conn.query('SELECT *  FROM `testAnswers` Where `testid`=?',
      testid, (err, results) => {
        console.log(testid)
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, totalQues: results }
            // console.log(totalQues)
          )
      })


  }
  getModuleByTestId(testid, callback) {
    const conn = dbCon()
    conn.query('SELECT m.module_title  FROM `test` t inner join module m on t.moduleId=m.module_id Where `testid`=?',
      testid, (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, module: results })
      })
  }
  getQuesCountByTestId(testid, callback) {
    const conn = dbCon()
    conn.query('SELECT count(isright)as rightans ,ques_id  FROM testAnswers WHERE testid= ? and isright=true',
      testid, (err, results) => {
        conn.end()
        if (err)
          callback({ status: false, msg: err.message })
        else
          callback({ status: true, course: results })
      })
  }


  // checkTestLimit(userId, moduleId, lquesLevel, callback) {
  //   const conn = dbCon();
  //   conn.query(
  //     'SELECT COUNT(*) as count FROM `test` WHERE `userid` = ? AND `moduleId` = ? AND `quesLevel` = ?',
  //     [userId, moduleId, lquesLevel],
  //     (err, results) => {
  //       conn.end();
  //       if (err) {
  //         callback({ status: false, msg: err.message });
  //       } else {
  //         const count = results[0].count;
  //         callback({ status: true, count: count });
  //       }
  //     }
  //   );
  // }
  checkTestLimit(userId, moduleId, lquesLevel, callback) {
    const conn = dbCon();

    // First, check if the user exists
    conn.query('SELECT COUNT(*) as userCount FROM `test` WHERE `userid` = ?', [userId], (err, userResults) => {
      if (err) {
        conn.end();
        callback({ status: false, msg: err.message });
        return;
      }

      if (userResults[0].userCount === 0) {
        conn.end();
        callback({ status: false, msg: 'User not found' });
        return;
      }

      // If the user exists, then check the test limit
      conn.query(
        'SELECT COUNT(*) as count FROM `test` WHERE `userid` = ? AND `moduleId` = ? AND `quesLevel` = ?',
        [userId, moduleId, lquesLevel],
        (err, results) => {
          conn.end();
          if (err) {
            callback({ status: false, msg: err.message });
          } else {
            const count = results[0].count;
            callback({ status: true, count: count });
          }
        }
      );
    });
  }

}


module.exports = new Test
