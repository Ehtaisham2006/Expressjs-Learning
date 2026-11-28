const express = require("express");
const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const app = express();

connectDB();

app.get("/search-emp/:value", async (req, res) => {
  let searchValue = req.params.value;
  let result = await Employee.find({
    $or: [
      { name: { $regex: searchValue , $options :  "a" } },
      { email: { $regex: searchValue , $options :  "a" } },
      { designation: { $regex: searchValue , $options :  "a" } },
      { department: { $regex: searchValue , $options :  "a" } },
    ],
  });
  res.send(result);
});

app.listen(2000, () => {
  console.log("Server is running at port 2000");
});
