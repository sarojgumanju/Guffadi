import mongoose from "mongoose";
import config from "../config/config.js";

async function connectDB(){
    try {
        await mongoose.connect(config.mongodbUrl)
        .then(() => console.log("MongoDB connected successfully!"))
        .catch((error) => console.log("Error: ", error))
    } catch (error) {
        console.error("Error conneting to MONGODB: ", error);
        process.exit(1); // 1 status code means fail, 0 means success.

    }
}

export default connectDB