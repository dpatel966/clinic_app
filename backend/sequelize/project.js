const {Model, DataTypes} = require('sequelize');
module.exports =(sequelize , DataTypes)=>{
    class Project extends Model{
        static associate (models){

        }
    }

    Project.init({
        project_id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        project_title:{
            type:DataTypes.STRING,

        },
        description:{
            type:DataTypes.STRING,

        },
        skill_apply:{
            type:DataTypes.STRING,
        },
        duration_in_month:{
            type:DataTypes.INTEGER,
        },
        person:{
            type:DataTypes.INTEGER,
        },

    },{
        sequelize,
        modelName:"Project",
        tableName:"project",
    })
    return Project;
}