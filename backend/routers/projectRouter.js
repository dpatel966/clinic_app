const express = require('express');
const { Project , errorHendlar } =  require('../sequelize');
const { where } = require('sequelize');
const router = express.Router();


router.post('/add',async(req,res)=>{
    try{
        const project = await Project.create({

            "project_title": req.body.project_title,
            "description": req.body.description,
            "skill_apply": req.body.skill_apply,
            "duration_in_month": req.body.duration_in_month,
            "person": req.body.person
        })
        res.json({
            status:true,
            project,
            message:"project data saved"
        })
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({
            status:false,
            err,
            message:"project not saved"
        })
    }
})
router.get('/list',async(req,res)=>{
    try{
        const project = await Project.findAll();

        res.json({
            status :true,
            project,
            message:"data find syccessfully"
        })

    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({
            status : false,
            err,
            message: "data not found "
        })
    }
});

router.put('/update/:id',async(req,res)=>{
    const id = req.params.id
    try{
      const project = await Project.update({

        "project_title": req.body.project_title,
        "description": req.body.description,
        "skill_apply": req.body.skill_apply,
        "duration_in_month": req.body.duration_in_month,
        "person": req.body.person

    },{where:{project_id:id}})

    res.json({
        status:true,
        project,
        message:"data updated successfully"
    })
    }catch(err){
        console.error(err);
        let error = errorHendlar(err);
        res.json({
            status:false,
            message:"data not upadate"
        })
    }
})

router.delete('/del/:id',async(req,res)=>{
    const id = req.params.id
    try{
          const data = await Project.findByPk(id);
          if(data === null){
            res.json({message:"data not found"})
           }else{
            
          await data.destroy();
          res.json({
            status:true,
            data,
            message:"project data deleted"
          })}
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({
            status:false,
            err,
            message:"project data not delete "
        })
    }
})
module.exports = router;