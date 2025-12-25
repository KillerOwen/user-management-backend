const mongoose = require('mongoose')

async function connectToDb(callback) {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected")
        callback();
    }
    catch(err){
        console.error("Database connection failed: ", err.message);
        callback(err);
    }
}
module.exports = connectToDb;