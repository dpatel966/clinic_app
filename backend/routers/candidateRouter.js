const express = require("express");
const {Candidateinfo,errorHendlar} = require('../sequelize/index');
const path = require('path')
const router = express.Router();

router.post('/addinfo', async (req, res) => {
    try {

        if (!req.files || !req.files.image) {
            return res.status(400).json({ status: false, message: 'No file uploaded' });
        }

        const img_file = req.files.image;
        const fileName = new Date().getTime() + path.extname(img_file.name);
        const filePath = path.join(__dirname, '../upload/user_image', fileName); 
        
        img_file.mv(filePath, async (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: false, message: 'Failed to upload file' });
            }

            
            try {
                // const candidate = await Candidateinfo.create({
                //     date_of_birth: req.body.date_of_birth,
                //     father_name: req.body.father_name,
                //     gender: req.body.gender,
                //     address: req.body.address,
                //     linkedin_profile: req.body.linkedin_profile,
                //     facebook_profile: req.body.facebook_profile,
                //     twitter_profile: req.body.twitter_profile,
                //     github_profile: req.body.github_profile,
                //     image: fileName, 
                //     shortlisted: req.body.shortlisted,
                //     template: req.body.template,
                //     isactive: req.body.isactive,
                //     job_title: req.body.job_title,
                //     language_known: req.body.language_known,
                //     skills: req.body.skills,
                //     interest: req.body.interest,
                //     marital_status: req.body.marital_status,
                //     objective: req.body.objective,
                //     nationality: req.body.nationality,
                //     person: req.body.person
                // });
                

                res.json({ status: true, message: 'Candidate data saved successfully' });
            } catch (err) {
                console.error(err);
                const error = errorHendlar(err);
                res.json({ status: false, error, message: 'Candidate data not saved' });
            }
        });
    } catch (err) {
        console.error(err);
        const error = errorHendlar(err);
        res.json({ status: false, error, message: 'Candidate data not saved' });
    }
});

router.get("/list",async(req,res)=>{
try{
    const candidate = await Candidateinfo.findAll({})

    res.json({status:true,data:candidate,message:"data find successfuly "})
}catch(err){
    console.error(err);
    const error = errorHendlar(err)
    res.json({status:false,error, message:"data not found"})
}
})
router.put('/updateinfo/:id',async(req,res)=>{
    const id = req.params.id
    try{
       const data = await Candidateinfo.update({

        
        "date_of_birth": req.body.date_of_birth,
        "father_name": req.body.father_name,
        "gender": req.body.gender,
        "address": req.body.address,
        "linkedin_profile": req.body.linkedin_profile,
        "facebook_profile": req.body.facebook_profile,
        "twitter_profile": req.body.twitter_profile,
        "github_profile": req.body.github_profile,
        "image": req.body.image,
        "shortlisted": req.body.shortlisted,
        "template": req.body.template,
        "isactive": req.body.isactive,
        "job_title": req.body.job_title,
        "language_known": req.body.language_known,
        "skills": req.body.skills,
        "interest": req.body.interest,
        "marital_status": req.body.marital_status,
        "objective": req.body.objective,
        "nationality": req.body.nationality,
        "person": req.body.person
       },{where:{id:id}})
       res.status(200).json({status:true,data,message:"data updated "})
    }catch(err){
        console.error(err);
        const error = errorHendlar(err);
        res.status(500).json({status:false,err,message:"data not updated "})

    }
})
router.delete('/deleteinfo/:id',async(req,res)=>{
    const id = req.params.id
try{
   const data = await Candidateinfo.findByPk(id);
   if(data === null){
    res.json({message:"data not found"})
   }else{
    
   await data.destroy();
   res.json({status:true,data,message:'data deleted successfully'})}
}catch(err){
    console.error(err);
    const error = errorHendlar(err);
    res.json({status:false,err,message:"data not delete "})
}
})
module.exports = router