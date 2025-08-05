const express = require('express');
const {Achievement, errorHendlar}=require('../sequelize');
 const router = express.Router();

 router.post('/add',async(req,res)=>{
    try{
         const achievement = await Achievement.create({
            "title": req.body.title,
            "description": req.body.description,
            "person": req.body.person,
            
         });
         res.json({
            status:true ,
            achievement,
            message:"achievement data saved successfully"
         })
    }catch(err){

    }
 })
 router.get('/list',async(req,res)=>{
    try{
      const achievement = await Achievement.findAll({});
      res.json({
        status:true,
        achievement,
        message:"data found successfully"
      })
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.json({
            status:false,
            err,
            message:"data not found "
        })
    }
 })
router.put('/update/:id',async(req,res)=>{

    const achievements_id = req.params.id

    try{
         const achievement = await Achievement.update({
            "title": req.body.title,
            "description": req.body.description,
            "person": req.body.person,
            

         },{where:{achievements_id}})
         res.json({
            status:true,
            message:"data updated successflly",
            achievement
         })
    }catch(err){
        console.error(err);
        res.json({
            status:false,
            err,
            message:"achievement data not updated"
        })
    }
}),
router.delete('/del/:id',async(req,res)=>{
    const achievements_id =req.params.id 
    try{
    const data = await Achievement.findByPk(achievements_id)

   if(data === null){
    res.json({message:"data not found"})
   }else{
    
    await data.destroy();
    res.json({
        status:true,
        message:"achievents data deleted"
        ,data
    })}
    }catch(err){
        console.error(err);
        res.json({
            status:false,
            err,
            message:"achivements data not delete"
        })
    }
})
 module.exports = router