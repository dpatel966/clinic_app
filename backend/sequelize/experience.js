const {Model, DataTypes}= require('sequelize');
module.exports = (sequelize,DataTypes)=>{
    class Experience extends Model{
        static associate (models){

        }
    }
    Experience.init({
        experience_id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        company_name:{
            type:DataTypes.STRING,

        },
        designation:{
            type:DataTypes.STRING,

        },
        start_date:{
            type:DataTypes.DATE
        },
        end_date:{
            type:DataTypes.DATE
        },
        job_status:{
            type:DataTypes.BOOLEAN
        },
        description:{
            type:DataTypes.STRING
        },
        duration:{
            type:DataTypes.STRING
        },
        person:{
            type:DataTypes.INTEGER
        },


    },{
        sequelize, 
        modelName:"Experience",
        tableName:"experience",
    })
return Experience;
}