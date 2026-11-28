const express  = require("express");
const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const { connect } = require("mongoose");
const app = express();

connectDB();


app.get("/employees",async (req, res)=>{
    try{
       const employees = await Employee.find();
       res.json(employees)   
    }
    catch(error){
    console.log("Error Fetcing Data", error);
    res.status(500).send("Server Error")
     }
})



app.get("/employees/:id",async (req, res)=>{
    try{
       const employee = await Employee.findById(req.params.id);
       if(!employee){
        return res.status(404)/express.json({msg : "Employee Not Found"})
       }
       res.json(employee)   
    }
    catch(error){
    console.log("Error Fetcing Data", error);
    res.status(500).send("Server Error")
     }
})

app.listen(2000, ()=>{
    console.log("Server is running on port 2000");    
})