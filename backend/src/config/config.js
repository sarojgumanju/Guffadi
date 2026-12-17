import dotenv from "dotenv"; // imports the dotenv package into your Node.js application.
dotenv.config(); //loads environment variables from a .env file into process.env.

const config = {
    port: process.env.PORT || 3000,
    hostName: process.env.HOST_NAME || "", 
    mongodbUrl: process.env.MONGODB_URL || "",
    jwtSecret: process.env.JWT_SECRET || ""
};

export default config;