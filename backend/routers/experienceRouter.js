const express = require('express')
const {Experience , errorHendlar} = require('../sequelize');
const { where } = require('sequelize');
const router = express.Router();


router.post('/add',async(req,res)=>{
    try{
      const experience = await Experience.create({
            
            "company_name": req.body.company_name,
            "designation": req.body.designation,
            "start_date": req.body.start_date,
            "end_date": req.body.end_date,
            "job_status": req.body.job_status,
            "description": req.body.description,
            "duration": req.body.description,
            "person": req.body.person,

      })

      res.json({
        status:true,
        experience,
        message: "experience details saved successfully"
      })
    }catch(err){
        console.error(err);
        const error= errorHendlar(err);
        res.json({
            status:false,
            message:"experience details not saved "
        })
    }
});

router.get("/list",async(req,res)=>{
    try{

      const data = await Experience.findAll({});

      res.json({
        status:true,
        data,
        message: "Data found successfully"
      })
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({
            status:false,
            error,
            message: "data not found "
        })
    }
});

router.put('/update/:id',async(req,res)=>{
 const id= req.params.id
    try{
        const experience = await Experience.update({
            
            "company_name": req.body.company_name,
            "designation": req.body.designation,
            "start_date": req.body.start_date,
            "end_date": req.body.end_date,
            "job_status": req.body.job_status,
            "description": req.body.description,
            "duration": req.body.description,
            "person": req.body.person,
        },{where:{experience_id:id}})

        res.json({
            status:true,
            experience,
            message:"data updated successfully"
        })
    }catch(err){
        console.error(err);
        const error= errorHendlar(err);
        res.json({
            status:false,
            message:"data not update"
        })
    }
})

router.delete('/delete/:id',async(req,res)=>{
    const experience_id = req.params.id
    try{
      const data = await Experience.findByPk(experience_id)
      
      if(data === null){
        res.json({message:"data not found"})
       }else{
        
      await data.destroy();
      res.json({
        status : true,
        data,
        message:"data deleted successfully"
      })}
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({
            status:false,
            err,
            message:"DATA NOT DELETE"
        })
    }
})



module.exports= router