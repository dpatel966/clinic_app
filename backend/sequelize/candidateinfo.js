const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    class Candidateinfo extends Model {
        static associate(models) {
            // Define associations here if needed
        }
    }

    Candidateinfo.init({
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        date_of_birth: {
            type: DataTypes.DATE,
        },
        father_name: {
            type: DataTypes.STRING,
        },
        gender: {
            type: DataTypes.STRING,
        },
        address: {
            type: DataTypes.STRING,
        },
        linkedin_profile: {
            type: DataTypes.STRING,
        },
        facebook_profile: {
            type: DataTypes.STRING,
        },
        twitter_profile: {
            type: DataTypes.STRING,
        },
        github_profile: {
            type: DataTypes.STRING,
        },
        image: {
            type: DataTypes.STRING,
        },
        shortlisted: {
            type: DataTypes.BOOLEAN,
        },
        template: {
            type: DataTypes.STRING,
        },
        isactive: {
            type: DataTypes.BOOLEAN,
        },
        job_title: {
            type: DataTypes.STRING,
        },
        language_known: {
            type: DataTypes.STRING,
        },
        skills: {
            type: DataTypes.STRING,
        },
        interest: {
            type: DataTypes.STRING,
        },
        marital_status: {
            type: DataTypes.STRING,
        },
        objective: {
            type: DataTypes.STRING,
        },
        nationality: {
            type: DataTypes.STRING,
        },
        person: {
            type: DataTypes.INTEGER,
        },
    }, {
        sequelize,
        modelName: "Candidateinfo",
        tableName: "candidateinfo", 
    });

    return Candidateinfo;
};
