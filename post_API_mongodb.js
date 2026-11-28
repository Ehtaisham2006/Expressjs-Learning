const express  = require("express");
const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const app = express();

connectDB();

app.use(express.json());

app.post("/employees", async(req,res)=>{
    try{
        const {name , email , designation , department } = req.body;

        const newEmployee = new Employee({
            name,
            email,
            designation,
            department
        });

        const  employee = await newEmployee.save() // Foer saving the data imn database
        res.json(employee);
    }catch(error){
        console.log("Error in saving data", error);
        res.status(500).send("Server Error")
        
    }
})

app.listen(2000,()=>{
    console.log("Server is running at port 2000");  
})