const {Model, DataTypes} = require('sequelize');
const { sequelize } = require('.');
module.exports = (sequelize,DataTypes)=>{

    class Achievements extends Model{
        static associate (models){

        }

    }
    Achievements.init({
        achievements_id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        title:{
            type:DataTypes.STRING,
        },
        description:{
            type:DataTypes.STRING,
        },
        person:{
            type:DataTypes.INTEGER
        },
    },{
        sequelize,
        modelName:"Achievement",
        tableName:"achievements"
    })
    return Achievements;
}