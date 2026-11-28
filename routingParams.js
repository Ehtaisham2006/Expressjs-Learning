const express = require("express");

const app = express();

app.get("", (req, res) => {
  //  res.send("Routing Parameters in ExpressJS")
  const name = req.query.name;
  if (name) {
    res.send(`Welcome ${name}`);
  } else {
    res.send("Routing Parameters in ExpressJS");
  }
});

app.listen(1000, () => {
  console.log("Server is running on Port no 1000");
});
