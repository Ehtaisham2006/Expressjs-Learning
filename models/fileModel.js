const mongoose = require("mongoose");

const fileModdel = new mongoose.Schema({
    filePath : String
})

module.exports = mongoose.model("File", fileModdel)