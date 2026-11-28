const express = require("express");
const app = express();

const jwt = require("jsonwebtoken");
const secret_key = "jkkb342342";

app.post("/login", (req, res) => {
  const user = {
    name: "Ehtaisham",
    email: "muhammad@gmail.com",
  };
  const token = jwt.sign({ user }, secret_key, { expiresIn: "500s" });
  res.json({ token });
});

const verifyToken = (req, res, next) => {
  const bearerHeader = req.headers["authorization"];
  if (bearerHeader) {
    const token = bearerHeader.split(" ")[1];
    req.token = token;
    next();
  } else {
   return  res.status(403).json({ result: "Token is not Found" });
  }
};

app.post("/protected", verifyToken, (req, res) => {
jwt.verify(req.token,secret_key, (err, authData)=>{
    if(err){
      res.status(403).json({result : "Unauthorized user"})
    }else{
      res.json({
        message : "You are an authorized User",
        authData
      })
    }
})



});

app.listen(2000, () => {
  console.log("Server is running on port 2000");
});
