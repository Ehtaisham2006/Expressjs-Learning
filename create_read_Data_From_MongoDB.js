const express = require("express");

const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const app = express();

connectDB();

const addEmployee = async () => {
  await Employee.create(
    {
      name: "Irtiza Khan",
      email: "irtiza@gmail.com",
      designation: "AI Engineer",
      department: "Computer Sci.",
    },

    {
      name: "Ali Raza",
      email: "ali@gmail.com",
      designation: "Backend Developer",
    },
  );
};

addEmployee();

const getEmployee = async () => {
  const employees = await Employee.find();
  console.log(employees);
};

getEmployee();

app.listen(2000, () => {
  console.log("Server is running at Port No # 2000");
});
