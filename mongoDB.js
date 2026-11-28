const express = require("express");

const connectDB = require("./db/db_connection.js");

const app = express();

connectDB();

const user = require("./models/userModel.js");

const addUser = async () => {
  await user.create({
    name: "Ehtaisham",
    email: "muhammadali@gmail.com",
  });
};

addUser();
app.listen(2000, () => {
  console.log("Server is running on port 2000");
});
