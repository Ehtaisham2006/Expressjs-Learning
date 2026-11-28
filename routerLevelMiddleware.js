const express = require('express')
const app = express();

// For applying middleware on multiple Route
const route = express.Router();


const reqFilter = require("./middleware")
// For applying middleware on a single Route
// app.get('',reqFilter,(req, res)=>{
// res.send("This is our Home Page")
// })

app.get('',reqFilter,(req, res)=>{
res.send("This is our Home Page")
})

route.get('/about',(req, res)=>{
res.send("This is our About Page")
})

route.get('/contact',(req, res)=>{
res.send("This is our Contact Page")
})

app.use('/',route)
app.listen(2000)