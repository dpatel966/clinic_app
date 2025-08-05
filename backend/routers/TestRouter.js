const express = require('express')
const { getCharsetNumber } = require('mysql/lib/ConnectionConfig')
const { GREEK_BIN } = require('mysql/lib/protocol/constants/charsets')
const router = express.Router()
const testModel = require('../models/TestModel')
const questionModel = require('../models/QuestionModel')


// router.get('/checkTestLimit', async (req, res) => {
//   const { userid, moduleId, quesLevel } = req.query;

//   try {
//     testModel.checkTestLimit(userid, moduleId, quesLevel, (result) => {
//       if (result.status) {
//         let remainingAttempts = 3 - result.count;
//         if (remainingAttempts < 0) remainingAttempts = 0;

//         let msg;
//         if (remainingAttempts > 0) {
//           msg = `${remainingAttempts} attempt${remainingAttempts > 1 ? 's' : ''} remaining.`;
//         } else {
//           msg = 'You have reached the maximum test limits. For more, please contact the admin.';
//         }
//         res.status(200).json({ status: true, msg: msg, data: remainingAttempts });
//       } else {
//         res.status(500).json(result);
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ status: false, msg: error.message });
//   }
// });

router.get('/checkTestLimit', async (req, res) => {
  const { userid, moduleId, quesLevel } = req.query;

  try {
    testModel.checkTestLimit(userid, moduleId, quesLevel, (result) => {
      if (result.status) {
        let remainingAttempts = 2 - result.count;
        if (remainingAttempts < 0) remainingAttempts = 0;

        let msg;
        if (remainingAttempts > 0) {
          msg = `${remainingAttempts} attempt${remainingAttempts > 1 ? 's' : ''} remaining.`;
        } else {
          msg = 'You have reached the maximum test limits. For more, please contact the admin.';
        }
        res.status(200).json({ status: true, msg: msg, data: remainingAttempts });
      } else {
        res.status(500).json(result);
      }
    });
  } catch (error) {
    res.status(500).json({ status: false, msg: 'An error occurred while processing your request.' });
  }
});


router.post('/savetest', async (request, response) => {

  let test = request.body.test
  // let ans  = req.params.answer
  try {
    await testModel.saveTestByUserId(test, (data) => {
      console.log(data)
      var testid = data.test.insertId
      console.log(testid)

      for (let testans of request.body.answer) {
        var isCorrect = 0
        if (testans.answers == testans.correctAns) {
          isCorrect = 1
        }
        var ob = {
          userid: test.userid,
          testid: testid,
          ques_id: testans.qid,
          answer: testans.answers,
          correctAns: testans.correctAns,
          isright: isCorrect,
          totalQ: test.totalQ
        }

        testModel.saveTestAnswer(ob)
        console.log("testanswer save", ob)
      }
      response.status(200).send({
        msg: 'Test Saved !'
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || 'some error occured .....'
    })
  }
})

//gettestanswer by userid  http://localhost:8989/api/test/listById
router.post('/listById', async (request, response) => {
  const userid = request.body.userid
  console.log(userid)
  try {
    await testModel.getTestAnswer(userid, async (data) => {

      if (data.status) {
        console.log(userid)
        for (x of data.test) {
          var testid = x.testid
          console.log(testid)
          var totalQue = await testModel.getTotalQuesByTestId(testid)
          if (totalQue.status)
            x.totalQues = totalQue.totalQues

        }
        console.log()
        response.status(200).send({
          userid: request.body.userid,
          testHistory: data
        })
      }
    })




  } catch (error) {
    response.status(500).send({
      message: error.message || ' error occured...'
    })
  }
})

// router.post('/listById', async (request, response) => {
//   try {
//     const userid = request.body.userid
//     console.log(userid)
//     await testModel.getTestAnswer(userid, data => {
//       console.log(userid)

//       console.log(data)
//       if (data.status) {
//         for (x of data.testHistory) {
//           var testid = x.testid

//           var responseT = testModel.getTotalQuesByTestId(testid)
//           if (responseT.status)
//             x.totalQ = responseT.totalQues
//         }

//         response.status(200).send({
//           userid: request.body.userid,
//           testHistory: data
//         })
//       }
//     })

//   } catch (error) {
//     response.status(500).send({
//       message: error.message || ' error occured...'
//     })
//   }
// })


// http://localhost:8989/api/test/testId
router.get('/:testid', async (request, response) => {
  let testid = request.params.testid
  try {
    await testModel.getTestByTestId(testid, (data) => {

      console.log('testdatabyis', data)
      response.status(200).send({
        test: data
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || ' error occured...'
    })
  }
})

// http://localhost:8989/api/test/list

router.get('/list', (request, response) => {
  try {
    testModel.getAllTest((data) => {


      response.status(200).send({


        message: 'test retrieved successfully',
        data,
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || 'Some error occurered while retrieving data'
    })
  }
})

router.get('/ques/:testid', async (request, response) => {
  let testid = request.params.testid
  try {
    await testModel.getTotalQuesByTest(testid, (data) => {


      console.log(data.testid)

      response.status(200).send({
        testid: testid,

        totalQues: data
      })
    })
  } catch (error) {
    response.status(500).send({
      message: error.message || 'error'
    })
  }
})


router.get('/module/:testid', async (request, response) => {
  let testid = request.params.testid
  try {
    await testModel.getModuleByTestId(testid, (data) => {

      console.log(data.testid)

      response.status(200).send({
        moduletitle: data
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || 'error'
    })
  }
})

//total attempted ques count
router.get('/attend/:testid', async (request, response) => {
  let testid = request.params.testid
  try {
    await testModel.getQuesCountByTestId(testid, (data) => {

      console.log(data.testid)

      response.status(200).send({
        rightans: data[0].rightans
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || 'error'
    })
  }
})






module.exports = router
