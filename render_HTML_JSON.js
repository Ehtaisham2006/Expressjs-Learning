const express = require("express");

const app = express();

app.get("/home", (req, res) => {
  res.send(`
    <input type = 'text' placeholder = "Enter Name" />
    <br/>
    <a href="./contact">Go to Contact US Page</a>
    `);
});

app.get("/contact", (req, res) => {
  res.send(`
    <h2>This is Contact Us Page</h2>
    <br/>
    <a href="/about">Go to About us Page</a>
    `);
});

app.get("/about", (req, res) => {
  res.send(`
   [
   {name : "Ehtaisham" , address : "ABC"}, 
   {name : "Irtiza" , address : "EFG"}, 
   {name : "Waqas" , address : "XYZ"}
   ]
    `);
});
app.listen(1000);
