import User from "../models/User.js";
import bcrypt from "bcrypt";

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
  const newUser = await User.create({ ...userData, password: hashedPassword });

  return newUser;
};

export default { signup };
