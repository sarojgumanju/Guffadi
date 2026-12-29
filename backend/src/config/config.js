import dotenv from "dotenv"; // imports the dotenv package into your Node.js application.
dotenv.config(); //loads environment variables from a .env file into process.env.

const config = {
    port: process.env.PORT || 3000,
    hostName: process.env.HOST_NAME || "", 
    mongodbUrl: process.env.MONGODB_URL || "",
    jwtSecret: process.env.JWT_SECRET || "",
    resendApiKey : process.env.RESEND_API_KEY || "", 
    emailFrom: process.env.EMAIL_FROM || "", 
    senderName : process.env.EMAIL_FROM_NAME || "", 
    clientUrl : process.env.CLIENT_URL || "",
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME || "", 
        apiKey: process.env.CLOUDINARY_API_KEY || "", 
        apiSecret: process.env.CLOUDINARY_API_SECRET || ""
    },
    arcjetKey: process.env.ARCJET_KEY || "", 
    arcjetEnv: process.env.ARCJET_ENV || "",
};

export default config;