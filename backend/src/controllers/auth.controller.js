import authService from "../services/auth.service.js";
import jwt from "../utils/jwt.js";

const signup = async (req, res) => {
  try {
    const newUser = await authService.signup(req.body);
    const { password, ...userDataWithoutPassword } = newUser.toObject();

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

const login = async (req, res) => {
  try {
    const user = await authService.login(req.body);

    const token = jwt.generateToken({
      _id: user._id,
      email: user.email,
    });

    // Set authentication cookie
    // stores the JWT in a browser cookie.
    res.cookie("jwt", token, {
      maxAge: 86400 * 1000,
      httpOnly: true, // prevernt XSS:cross-site scripting attack
      sameSite: "strict", // CSRF attack
      // secure: process.env.NODE_ENV === "development" ? false : true,
    });

    return res.status(200).json({
      success: true,
      message: "Login successfull!",
      data: user,
      token,
    });
  } catch (error) {
    // console.error("Login error: ", error.message);
    const statusCode =
      error.message === "Invalid email or password!" ? 401 : 400;
    return res.status(statusCode).json({
      success: false,
      message: error.message,
    });
  }
};

const logout = async (req, res) => {
  // simpler way
  // res.cookie("jwt", "", {maxAge: 0});

  try {
    res.clearCookie("jwt", {
      httpOnly: true,
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully!",
    });
  } catch (error) {
    // console.error("Logout error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while logging out.",
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const updatedUser = await authService.updateProfile(userId, req.body);

    return res.status(200).json({
      success: true,
      message: "Proile updated successfully!",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export default { signup, login, logout, updateProfile };
