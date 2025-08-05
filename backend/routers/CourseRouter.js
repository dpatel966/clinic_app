const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require('uuid')
const path = require('path')
const courseModel = require("../models/CourseModel");
const courseModuleModel = require("../models/CourseModulesModel")
const courseValidation = require("../middleware/joivalidations/coursevalidate");
const jwt = require("../middleware/authentication/jwtAuth");
const { authenticateToken } = require("../middleware/authentication/jwtAuth");
const CourseModel = require("../models/CourseModel");


router.post("/save", (request, response) => {
  let course = request.body;
  try {
    // const value = await courseValidation.validateCourse (course);
    courseModel.addCourse(course, (course) => {
      response.status(200).send({
        message: "course created successfully",
        course_id: course.insertId,
        course: request.body,
      });
    });
  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurred while creating course.",
    });
  }
});



// create course with image express changes copy
// router.post("/save", (request, response) => {

//   try {
//     console.log(request.body)
//     console.log(request.files)
//     var data = request.body
//     var files = request.files

//     console.log(data)
//     var file = files.image
//     const d = new Date();
//     const newFileName = uuidv4() + ".jpg";
//     var dir = path.join("upload/image/")
//     const mv = file.mv

//     const uploadPath = path.join(dir, newFileName)
//     mv(uploadPath)
//     const dbPath = "https://backend.skilledfresher.in/upload/image/" + newFileName
//     data.image = dbPath

//     courseModel.addCourse(request.body, (data) => {
//       response.status(200).send({
//         message: "course created successfully",
//         course_id: data.insertId,
//         course: request.body,
//       });
//     })
//   }
//   catch (error) {

//     response.status(500).send({
//       message: error.message || "Some error occurred while creating course.",
//     });

//   }
// })




//get allcourses
router.get("/list", (request, response) => {

  try {
    courseModel.getAllCourses((data) => {
      response.status(200).send({
        message: "courses retrieved successfully",
        course: data,
      });
    });
  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurered while retrieving data",
    });
  }
});

router.get("/listCourse", async (request, response) => {
  try {
    await courseModel.getAllCoursesList(async data => {

      if (data.status) {
        for (x of data.course) {
          var course_id = x.course_id;

          var responseM = await courseModuleModel.getCourseModuleById(course_id);
          if (responseM.status)
            x.module = responseM.course_modules;
        }
        response.status(200).send({
          message: "courses retrieved successfully",
          course: data,
        });
      }

    });

  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurered while retrieving data",
    });
  }
});



// get courses by id
router.get("/get/:id", (request, response) => {
  try {
    let id = request.params.id;
    let course = request.body;
    courseModel.getCoursesById(id, course => {
      response.status(200).send({
        message: "Course retrived  ",
        id: request.params.id,
        course: course,
      });
    })

  } catch (err) {
    response.status(500).send({
      message:
        err.message || "some error occurred while getting courses by id",
    });
  }
});





// router.put("/update", (request, response) => {
//   var data = request.body
//   var files = request.files
//   console.log(data, files)
//   if (files == null) {
//     courseModel.updatecourse(data, (status, records) => {

//       response.status(200).send({
//         status, records, data
//       });
//       // response.json({ status, records })
//       // console.log(status, records)

//     })
//   }
//   else {

//     var file = files.image
//     const d = new Date();
//     const newFileName = uuidv4() + ".jpg";
//     var dir = path.join("upload/image/")
//     const mv = file.mv

//     const uploadPath = path.join(dir, newFileName)
//     mv(uploadPath)
//     const dbPath = "https://backend.skilledfresher.in/upload/image/" + newFileName
//     data.image = dbPath


//     courseModel.updateImage(request.body, (status, data) => {

//       if (request.body.course_id == '') {
//         response.status(200).send({
//           message: "please insert courseid"
//         });
//       } else {
//         response.status(200).send({
//           status,
//           data: request.body
//         });
//       }
//     })

//   }
// })



// router.put("/update", (request, response) => {
//   var data = request.body;
//   var files = request.files;
//   console.log(data, files);

//   if (request.body.course_id === '') {
//     response.status(400).json({
//       status: false,
//       message: "Please insert course ID."
//     });
//     return;
//   }

//   if (!files || !files.image || files.image.size === 0) {
//     courseModel.updateCourse(data, (result) => {
//       if (result.status) {
//         response.status(200).json({
//           status: true,
//           data: result.data,
//           message: "Record updated for course!"
//         });
//       } else {
//         response.status(500).json({
//           status: false,
//           message: result.msg,
//           error: result.error
//         });
//       }
//     });
//   } else {
//     var file = files.image;
//     const newFileName = uuidv4() + ".jpg";
//     var dir = path.join("upload/image/");
//     const mv = file.mv;
//     const uploadPath = path.join(dir, newFileName);
//     mv(uploadPath);

//     const dbPath = "https://backend.skilledfresher.in/upload/image/" + newFileName;
//     data.image = dbPath;

//     courseModel.updateImage(data, (result) => {
//       if (result.status) {
//         response.status(200).json({
//           status: true,
//           data: result.data,
//           message: "Record updated for image!"
//         });
//       } else {
//         response.status(500).json({
//           status: false,
//           message: result.msg,
//           error: result.error
//         });
//       }
//     });
//   }



// });

router.put("/update/:course_id", (request, response) => {
  const course_id = request.params.course_id;
  const data = request.body;

  if (course_id === '') {
    response.status(400).json({
      status: false,
      message: "Please insert course ID."
    });
    return;
  }

  courseModel.updateCourse(course_id, data, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        data: result.data,
        message: "Record updated for course!"
      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg,
        error: result.error
      });
    }
  });
});



router.put("/update/image/:course_id", (request, response) => {
  const course_id = request.params.course_id;
  const image = request.files && request.files.image;

  if (!image || image.size === 0) {
    response.status(400).json({
      status: false,
      message: "Please provide a valid image."
    });
    return;
  }

  const newFileName = uuidv4() + ".jpg";
  const dir = path.join("upload/image/");
  const uploadPath = path.join(dir, newFileName);
  image.mv(uploadPath);

  const dbPath = "https://backend.skilledfresher.in/upload/image/" + newFileName;

  courseModel.updateImage(course_id, dbPath, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        data: result.data,
        message: "Record updated for image!"
      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg,
        error: result.error
      });
    }
  });
});

router.delete("/delete/:course_id", (request, response) => {
  const courseId = request.params.course_id;
  console.log(courseId)

  // Check if courseId is provided
  if (!courseId) {
    response.status(400).json({
      status: false,
      message: "Please provide a course ID."
    });
    return;
  }

  courseModel.deleteCourse(courseId, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        message: result.message, courseId

      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});




module.exports = router;
