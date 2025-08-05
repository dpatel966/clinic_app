const express = require('express')
const router = express.Router()
const questionModel = require('../models/QuestionModel')
const quesValidation = require('../middleware/joivalidations/questionvalidate')
const { response } = require('express')
// const {authenticateToken} = require('../middleware/authentication/jwtAuth')


//post/create questions
router.post('/save', async (request, response) => {
  let questions = request.body

  try {
    // const value = await quesValidation.validateQuestions(questions)
    await questionModel.addQuestion(questions, (data) => {

      response.status(200).send({
        message: 'questions added successfully',
        ques_id: data.insertId,
        questions: request.body
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || 'Some error occurred while creating questions.'
    })
  }
})

//get
router.get('/list/:start', async (request, response) => {
  try {
    await questionModel.getAllQuestion(request.params.start, (data) => {

      response.status(200).send({
        message: 'questions retrieved',
        question: data
      })
    })

  } catch (error) {
    console.log(error)
    response.status(500).send({
      message: error.message || 'Some error occurered while retrieving data'
    })
  }
})




router.get('/list/getQuesById/:ques_id', async (request, response) => {
  let ques_id = request.params.ques_id

  try {
    await questionModel.getQueById(ques_id, (data) => {


      response.status(200).send({
        message: 'questions By Id',

        ques: data
      })
    })

  } catch (error) {
    response.status(500).send({
      message: error.message || 'Some error occurered while retrieving data'
    })
  }
})

router.post('/getQuestionById', async (request, response) => {
  try {
    let quesLevel = request.body.quesLevel
    let moduleId = request.body.moduleId
    let userid = request.body.userid
    await questionModel.getQuestionById(quesLevel, moduleId, userid, (data) => {


      // console.log(data);
      response.status(200).send({
        level: quesLevel,
        userid: userid,
        module: moduleId,
        question: data
      })
    })

  } catch (error) {
    response.status(500).send({
      message:
        error.message || 'some error occurred while getting courses by id'
    })
  }
})

// router.post("/",async(req,res)=>{
//   res.status("ok")
// })

router.post('/getAllQuestionById', async (request, response) => {
  try {
    let course_id = request.body.course_id

    let quesLevel = request.body.quesLevel
    let moduleId = request.body.moduleId

    await questionModel.getAllQuestionById(course_id, quesLevel, moduleId, (data) => {


      // console.log(data);
      response.status(200).send({
        level: request.body.quesLevel,
        question: data
      })
    })

  } catch (error) {
    response.status(500).send({
      message:
        error.message || 'some error occurred while getting courses by id'
    })
  }
})


// question by module

router.post('/questionbymodule', async (request, response) => {
  try {


    let quesLevel = request.body.quesLevel
    let moduleId = request.body.moduleId

    await questionModel.questionByModule(quesLevel, moduleId, (data) => {


      // console.log(data);
      response.status(200).send({
        level: request.body.quesLevel,
        question: data
      })
    })

  } catch (error) {
    response.status(500).send({
      message:
        error.message || 'some error occurred while getting courses by id'
    })
  }
})



router.delete("/delete/:ques_id", (request, response) => {
  const ques_id = request.params.ques_id;
  console.log(ques_id)

  // Check if courseId is provided
  if (!ques_id) {
    response.status(400).json({
      status: false,
      message: "Please provide a module ID."
    });
    return;
  }

  questionModel.deleteQuestion(ques_id, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        message: result.message, ques_id

      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });



});


router.put("/update/:ques_id", (request, response) => {
  var data = request.body;
  var ques_id = request.params.ques_id; // Retrieve module_id from request parameters

  console.log(data);

  if (ques_id === '') {
    response.status(400).json({
      status: false,
      message: "Please insert Questione ID."
    });
    return;
  } else {
    // Pass module_id as an argument to the updateModule function
    questionModel.updateQuestions(ques_id, data, (result) => {
      if (result.status) {
        response.status(200).json({
          status: true,
          data: result.data,
          message: "Record updated for question !"
        });
      } else {
        response.status(500).json({
          status: false,
          message: result.msg,
          error: result.error
        });
      }
    });
  }
});

module.exports = router
