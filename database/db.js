const mongoose = require("mongoose")

const connectToDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGO DB is Connected successfully");
    }catch(e){
        console.error("MONGO DB failed to connect");
        process.exit(1);
    }
}
module.exports = connectToDB;