const {Model, DataTypes}= require('sequelize');
module.exports=(sequelize,DataTypes)=>{
    class Contanc extends Model{
        static associate (models){

        }
    }
    Contanc.init({
        contact_id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name:{
            type:DataTypes.STRING,

        },
        email:{
            type:DataTypes.STRING,
        },
        subject:{
            type:DataTypes.STRING,
        },
        message:{
            type:DataTypes.STRING
        }
    },{
        sequelize,
        modelName:"Contact",
        tableName:"contact",
        timestamps:false,
    })
    return Contanc ;
}