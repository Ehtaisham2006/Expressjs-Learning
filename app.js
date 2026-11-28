const express = require('express')

const app = express();

app.get('',(req, res)=>{
res.send("Hello ! I am Learning Express JS")
})


app.get('/contact',(req, res)=>{
res.send("Hello ! Contact Us")
})

app.listen(1000)