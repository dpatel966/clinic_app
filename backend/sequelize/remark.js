const { Model, DataTypes } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Remark extends Model {
        static associate(models) {
            
        }
    }

    Remark.init({
        remark_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true,
        },
        candidate_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        marks: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        comments: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        section_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        expected_review_date: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        reviewer: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        approved: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
    }, {
        sequelize,
        tableName: "remark",
        modelName: "Remark",
    });

    return Remark;
};
