const {Model, DataTypes } = require('sequelize');
module.exports = (sequelize,DataTypes)=>{
    class Education extends Model{
        static associate (models){

        }
    }
    Education.init({
        education_id:{
            type : DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        education_name:{
            type:DataTypes.STRING,

        },
        passing_year:{
            type:DataTypes.STRING,

        },
        institute_name:{
            type:DataTypes.STRING,
        },
        board_or_university:{
            type:DataTypes.STRING
        },
        percentage_or_grade:{
            type:DataTypes.STRING
        },
        person:{
            type:DataTypes.INTEGER,
        
        }
    },{
        sequelize,
        modelName:"Education",
        tableName:"education"
    })
    return Education
}