import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required!"],
      lowercase: [true, "Email should be in lowercase."],
      unique: true,
    },
    fullName: {
      type: String,
      required: [true, "User's name is requuired!"],
    },
    password: {
      type: String,
      required: true,
      minLength: [6, "minimum length of password must be 6"],
    },
    profilePic: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true, // automatically adds two fields to every document: createdAt and updatedAt
  },
);

export default mongoose.model("User", userSchema);
