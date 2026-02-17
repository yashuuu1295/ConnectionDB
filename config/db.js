const mongoose = require("mongoose");

const  connectionDb = async () =>{
    try{
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017/users");

    console.log("Mongodb Connected Successfully");
    }catch(err){
        console.log("MongoDb Connection Failed", err.message);
        process.exit(1);
    }

}

module.exports = connectionDb;