const mongoose = require("mongoose");

const mongo_url = process.env.MONGO_URI;

const connectDB = async (req , res) =>{
    try {
        await mongoose.connect(mongo_url)
        console.log("mongodb connected");
        
    } catch (error) {
        console.error(`Mongodb not connected : ${error}`);
        
    }
}

module.exports = connectDB;