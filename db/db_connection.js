// const mongoose = require("mongoose");

// const connectDB = async ()=>{
//     try{
//         await mongoose.connect('mongodb+srv://muhammadehtaishamali_db_user:sQd2GvwCNHUI9DHi@cluster0.dalggws.mongodb.net/')
//         console.log("MongoDB Connected Succesfully");       
//     }
//     catch(err){
//         console.log("MondoDB Connection Failed Error Occured", err);
        
//     }
// }

// module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://muhammadehtaishamali_db_user:sQd2GvwCNHUI9DHi@cluster0.dalggws.mongodb.net/"
    );
    console.log("MongoDB Connected Succesfully");
  } catch (err) {
    console.log("MondoDB Connection Failed Error Occured", err);
  }
};

module.exports = connectDB;