const express = require("express");
const app = express();

const reqFilter = (req,res,next)=>{
    const salary = req.query.salary;
    if(!salary){
     res.send("No Salary Provided!")
    }else if(salary < 50000){
        res.send("Your Salary is below 50000")
    }else{
        next();
    }
}

app.use(reqFilter)
app.get('/',(req,res)=>{
    res.send("This is Our Middleware Concepts Learning in NodeJS")
})

app.get('/about',(req,res)=>{
    res.send("This is About page in NodeJS")
})

app.listen(2000,()=>{
    console.log("Server is running on Port No # 2000");
    
})