import User from "../models/User.js";
import bcrypt from "bcrypt";
import sendEmail from "../utils/email.js";
import config from "../config/config.js";
import cloudinary from "../lib/cloudinary.js";

const signup = async (userData) => {
  const { email, fullName, password } = userData;

  if (!fullName || !email || !password) {
    throw new Error("All fields are required!");
  }

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters!");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email format!");
  }

  // Check whether user already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists!");
  }

  // Hash password
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(password, salt);

  // create user
  // const newUser = await User.create({ ...userData, password: hashedPassword });
  const newUser = await User.create({
    fullName: fullName.trim(),
    email,
    password: hashedPassword,
  });

  // Send welcome email

  try {
    // console.log(config.clientUrl);
    await sendEmail(email, fullName, config.clientUrl);
  } catch (error) {
    console.error("Welcome email failed:", error.message);
  }

  return newUser;
};

const login = async (userData) => {
  const { email, password } = userData;

  // Validate input
  if (!email || !password) {
    throw new Error("Email and password are required!");
  }

  const user = await User.findOne({ email });
  // console.log(user);

  if (!user) {
    throw new Error("Invalid email or password!");
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password!");
  }

  const userObject = user.toObject();
  delete userObject.password;

  return userObject;
};


const updateProfile = async (userId, userData) => {
  const { profilePic } = userData;

  // Validate profile picture
  if (!profilePic) {
    throw new Error("Profile picture is required!");
  }

  // Upload image to Cloudinary
  const uploadResponse = await cloudinary.uploader.upload(profilePic);

  // Update user profile
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    {
      profilePic: uploadResponse.secure_url,
    },
    {
      new: true,
      runValidators: true,
    },
  ).select("-password");

  if (!updatedUser) {
    throw new Error("User not found!");
  }

  return updatedUser;
};

export default { signup, login, updateProfile };
