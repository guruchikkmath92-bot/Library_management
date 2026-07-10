const mongoose = require("mongoose");
const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
        console.log("Database :", mongoose.connection.name);
        console.log("Host :", mongoose.connection.host);
    } catch (error) {   
        console.log("MongoDB connection failed");
        console.log(error.message  );
        process.exit(1);
    }
    };

    module.exports = connectDB;