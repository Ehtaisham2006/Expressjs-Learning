const express = require("express");
const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const app = express();

connectDB();

app.delete("/employee/:id", async (req, res) => {
  try {
    const employeeId = req.params.id;
    const deleteEmployee = await Employee.findByIdAndDelete(employeeId);

    if (!deleteEmployee) {
      return status(404).json({ msg: "Error occured while deleting data" });
    }
    res.json({ msg: "Employee Deleted Successfully" });
  } catch (error) {
    console.log("Error Occured while deletion");
    res.status(500).send("Server Error");
  }
});

app.listen(2000,()=>{
    console.log("Server is running at port 2000");  
})