import authService from "../services/auth.service.js";
import jwt from "../utils/jwt.js";

const signup = async (req, res) => {
  try {
    const newUser = await authService.signup(req.body);
    const {password, ...userDataWithoutPassword} = newUser.toObject();

    if (!newUser) {
      return res.status(400).json({
        success: false,
        message: "Invalid user data!",
      });
    }

    const token = jwt.generateToken({
      _id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
    });

    // stores the JWT in a browser cookie.
    res.cookie("jwt", token, {
      maxAge: 86400 * 1000,
      httpOnly: true, // prevernt XSS:cross-site scripting attack
      sameSite: "strict", // CSRF attack
      // secure: process.env.NODE_ENV === "development" ? false : true,
    });


    return res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: userDataWithoutPassword,
      token,
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Something went wrong!",
    });
  }
};

const login = async (req, res) => {};

const logout = async (req, res) => {};

export default { signup, login, logout };
