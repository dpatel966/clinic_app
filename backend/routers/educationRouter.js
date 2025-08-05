const express = require('express');
const {Education ,errorHendlar }= require("../sequelize");
const router= express.Router();



router.post('/add',async(req,res)=>{
  try{
    const education = await Education.create({
    "education_name": req.body.education_name,
    "passing_year": req.body.passing_year,
    "institute_name": req.body.institute_name,
    "board_or_university": req.body.board_or_university,
    "percentage_or_grade": req.body.percentage_or_grade,
    "person": req.body.person,
    
    });
    res.json({
      status:true,
      education,
      message:"data saved successfully "
    })
  }catch(err){
console.error(err);
const error = errorHendlar(err);
res.json({
  status:false,
  err,
  message:"education data not saved "
})
  }
})

router.get("/list",async(req,res)=>{
    try{
      const education = await Education.findAll({});
      res.json({status:true,education,message:"data find successfuly"})
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({statu:false,error,message:"data not found "})
    }
});

router.put('/update/:id',async(req,res)=>{
  const education_id = req.params.id
  try{
    const education = await Education.update({
      "education_name": req.body.education_name,
      "passing_year": req.body.passing_year,
      "institute_name": req.body.institute_name,
      "board_or_university": req.body.board_or_university,
      "percentage_or_grade": req.body.percentage_or_grade,
      "person": req.body.person,
      
      },{where:{education_id}});
      res.json({
        status:true,
        education,
        message:"data updated successfully "
      })
  
  }catch(err){
    console.error(err);
    const error = errorHendlar(err);
    res.json({
      status:false,
      err,
      message:"data not update"
    })
  }
})
router.delete('/delete/:id',async(req,res)=>{
  const education_id = req.params.id 
  try{
    const data = await Education.findByPk(education_id);
    if(data === null){
      res.json({message:"data not found"})
     }else{
      
    await data.destroy();
    res.json({
      status:true,
      data,
      message: " data deleted successfully"
    })}
  }catch(err){
    console.error(err);
    const error = errorHendlar(err);
    res.json({
      status:false,
      err,
      message:"data not delete "
    })
  }
})

module.exports = router