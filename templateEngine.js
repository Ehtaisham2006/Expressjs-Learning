const express = require("express");

const app = express();

// ejs = embeded-js
app.set("view engine", "ejs");

app.get("/welcome", (req, res) => {

    const empInfo = {
        name : "Ehtaisaham Ali",
        id : "123"
    }
  res.render("welcome", {empInfo});
});

app.listen(1000, () => {
  console.log("Server is running at port no # 1000");
});
