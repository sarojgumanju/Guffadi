
import User from "../models/User.js";
import jwt from "../utils/jwt.js";

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from cookies
    const token = req.cookies?.jwt;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - No token provided.",
      });
    }

    // Verify JWT token
    let decoded;

    try {
      decoded = jwt.verifyToken(token);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - Invalid or expired token.",
      });
    }

    // Find authenticated user
    const user = await User.findById(decoded._id)
      .select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - User not found.",
      });
    }

    // Attach user to request
    req.user = user;

    next();

  } catch (error) {
    console.error("Error in authMiddleware:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export default authMiddleware;
