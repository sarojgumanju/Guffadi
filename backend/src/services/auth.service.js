import User from "../models/User.js";

const signup = async (data) => {
  try {
    const existingUser = await User.findOne({ email });
  } catch (error) {}
};

export default { signup };
