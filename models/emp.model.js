import Sequelize from "../db/dbconfig.js"
import { DataTypes } from "sequelize";

const employee = Sequelize.define('Employee', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.TEXT,
        allowNull: false,
        max:50
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    leaveBalance:{
        type: DataTypes.INTEGER,
        allowNull: true
    }
})

export default employee