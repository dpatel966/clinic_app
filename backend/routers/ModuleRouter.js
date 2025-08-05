const express = require("express");
const router = express.Router();
const moduleModel = require("../models/ModuleModel");
const moduleValidation = require("../middleware/joivalidations/modulevalidate");
const ModuleModel = require("../models/ModuleModel");

//post/create modules
router.post("/save", async (request, response) => {
  let module = request.body;
  try {
    // const value = await moduleValidation.validateModule(module)
    await moduleModel.addModules(module, (module) => {

      response.status(200).send({
        message: "module created successfully",
        module_id: module.insertId,
        module: request.body,
      });
    });

  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurred while creating module.",
    });
  }
});

//get allmodules
router.get("/list", async (request, response) => {
  try {
    await moduleModel.getAllModules((data) => {

      response.status(200).send({
        message: "modules retrieved successfully",
        module: data,
      });
    });

  } catch (error) {
    response.status(500).send({
      message: error.message || "Some error occurered while retrieving data",
    });
  }
});

router.get("/getModuleById/:module_id", async (request, response) => {
  try {
    let module_id = request.params.module_id;

    await moduleModel.getModuleById(module_id, data => {

      response.status(200).send({
        message: "module retrived  ",
        id: request.params.module_id,
        module_title: data.module_title,
        module: data,
      });
    });

  } catch (error) {
    response.status(500).send({
      message:
        error.message || "some error occurred while getting module by id",
    });
  }
});


router.delete("/delete/:module_id", (request, response) => {
  const moduleId = request.params.module_id;
  console.log(moduleId)

  // Check if courseId is provided
  if (!moduleId) {
    response.status(400).json({
      status: false,
      message: "Please provide a module ID."
    });
    return;
  }

  moduleModel.deleteModule(moduleId, (result) => {
    if (result.status) {
      response.status(200).json({
        status: true,
        message: result.message, moduleId

      });
    } else {
      response.status(500).json({
        status: false,
        message: result.msg
      });
    }
  });
});


router.put("/update/:module_id", (request, response) => {
  var data = request.body;
  var module_id = request.params.module_id; // Retrieve module_id from request parameters

  console.log(data);

  if (module_id === '') {
    response.status(400).json({
      status: false,
      message: "Please insert Module ID."
    });
    return;
  } else {
    // Pass module_id as an argument to the updateModule function
    moduleModel.updateModule(module_id, data, (result) => {
      if (result.status) {
        response.status(200).json({
          status: true,
          data: result.data,
          message: "Record updated for module!"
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
