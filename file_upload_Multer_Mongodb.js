// const express = require("express");
// const multer = require("multer");
// const File = require("./models/fileModel");
// const connectDB = require("./db/db_connection");
// const app = express();

// connectDB();

// const fileUpload = multer({
//     storage : multer.diskStorage({
//         destination : function(req , file , cb){
//             cb(null , 'uploads')
//         },
//         filename : function(req , file , cb){
//             const uniqueName = file.fieldname + "-" + Date.now() + ".jpg";
//             cb(null, uniqueName)
//         }
//     })
// }).single("my_file")

// app.post("file-upload",fileUpload , (req, res)=>{
//     if(!req.file){
//         return res.status(404).send("No File Uploaded")
//     }
//     const newFile = new File({
//         filePath : req.file.path
//     })

//     newFile.save()
//     .then(()=> res.send("File Uploaded Successfully"))
//     .catch((err)=>res.send("Error Occured while file uploading"))
// })

// app.listen(2000,()=>{
//     console.log('Server at port 2000');
    
// })
const express = require("express");
const multer = require("multer");
const File = require("./models/fileModel");
const connectDB = require("./db/db_connection");
const app = express();

connectDB();

const fileUpload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads");
    },
    filename: function (req, file, cb) {
      const uniqueName = file.fieldname + "-" + Date.now() + ".jpg";
      cb(null, uniqueName);
    },
  }),
}).single("my_file");

app.post("/file-upload", fileUpload, (req, res) => {
  if (!req.file) {
    return res.status(404).send("No File Uploaded");
  }

  const newFile = new File({
    filePath: req.file.path,
  });

  newFile
    .save()
    .then(() => res.send("File Uploaded Successfully"))
    .catch(() => res.send("Error Occured while file uploading"));
});

app.listen(2000, () => {
  console.log("Server at port 2000");
});