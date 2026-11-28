const mongoose = require("mongoose");

const employeeModel = new mongoose.Schema({
    name : String,
    email : String,
    designation : String,
    deptaertment : String,
})

module.exports = mongoose.model("Employee", employeeModel)