import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Name is required"],
      minlength: [3, "Name must be at least 3 characters long"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    password: {
      type: String,
      minlength: [6, "Password must be at least 6 characters"],
  
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    accountType: {
      type: String,
      enum: ["password", "google"],
      default: "password",
    },
    lastLogin: {
      type: Date,
      default: null,
    },
  },
  { timeStamp: true }
);

const User = mongoose.model("user", userSchema);
export default User;
