const express = require("express");
const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const app = express();

connectDB();

app.use(express.json());

app.patch("/employee/:id", async (req, res) => {
  try {
    const employeeId = req.params.id;
    const updatedData  = req.body;
    const updateEmployee = await Employee.findByIdAndUpdate(
      employeeId,
      {$set : updatedData},
      { new: true },
    );
    if (!updateEmployee) {
      res.status(404).json({ msg: "Employee Not Found" });
    }
    res.json(updateEmployee);
  } catch (error) {
    console.log("Error Occured during updation");
    res.status(500).send("Server Error");
  }
});

app.listen(2000,()=>{
    console.log("Server is running at port 2000");
    
})