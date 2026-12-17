import jwt from "jsonwebtoken";
import config from "../config/config.js"

const generateToken = (data) => {
    const token = jwt.sign(data, config.jwtSecret, {expiresIn: "30d"});
    return token;
};

export default {generateToken};