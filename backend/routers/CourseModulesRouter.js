const express = require("express");
const router = express.Router();
const courseModuleModel = require("../models/CourseModulesModel");
const Module = require("../models/ModuleModel");

// post/create coursesmodules
router.post("/save", async (request, response) => {
  let course_modules = request.body;

  try {
    await courseModuleModel.addCoursesModules(course_modules, (data) => {

      response.status(200).send({
        message: "course with modules created successfully",
        course_modules: data.insertId,
        course_modules: request.body,
      });
    });

  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurred while creating course_modules.",
    });
  }
});

//get
router.get("/list", async (request, response) => {
  try {
    await courseModuleModel.getAllCoursesModule((data) => {

      response.status(200).send({
        message: "courses with modules retrieved successfully",
        courses_modules: data,
      });
    });

  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurered while retrieving course data",
    });
  }
});

// get courses by id
router.post("/listBymodule", async (request, response) => {
  try {
    let id = request.body.id;
    await courseModuleModel.getCourseModuleByCourseId(id, (data) => {
      console.log(data)
      response.status(200).send({
        message: "Modules ",
        courseid: request.body.id,
        modules: data,
      });
    });

  } catch (error) {
    response.status(500).send({
      message:
        error.message || "some error occurred while getting modules by id",
    });
  }
});

// router.get("/getCourseModuleById/:course_id", async (req, res) => {
//   try {
//     let course_id = req.params.course_id;
//     let data = await courseModuleModel.getCourseModuleById(course_id);

//     res.status(200).send({
//       message: "Modules ",
//       courseid: req.params.course_id,
//       modules: data,
//     });
//   } catch (error) {
//     res.status(500).send({
//       message:
//         error.message || "some error occurred while getting courses by id",
//     });
//   }
// });


router.delete("/delete/:course_module_id", (request, response) => {
  const course_module_id = request.params.course_module_id;
  console.log(course_module_id)

  // Check if courseId is provided
  if (!course_module_id) {
    response.status(400).json({
      status: false,
      message: "Please provide a module ID."
    });
    return;
  }

  courseModuleModel.deleteCourseModule(course_module_id, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        message: result.message, course_module_id

      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


router.put("/update/:course_module_id", (request, response) => {
  var data = request.body;
  var course_module_id = request.params.course_module_id; // Retrieve module_id from request parameters

  console.log(data);

  if (course_module_id === '') {
    response.status(400).json({
      status: false,
      message: "Please insert CourseModule ID."
    });
    return;
  } else {
    // Pass module_id as an argument to the updateModule function
    courseModuleModel.updateCourseModule(course_module_id, data, (result) => {
      if (result.status) {
        response.status(200).json({
          status: true,
          data: result.data,
          message: "Record updated for course_module!"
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

module.exports = router;
