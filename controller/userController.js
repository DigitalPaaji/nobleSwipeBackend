import { creatToken } from "../helper/token.js";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs"


export const createAdmin = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

   
    const hashedPassword = await bcrypt.hash(password, 10);

  
    const newAdmin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      accountType: "password",
      lastLogin: null,
    });

    return res.status(201).json({
      success: true,
      message: "Admin created successfully",
      
    });
  } catch (error) {
    console.error("Create Admin Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({success:false, message: "Email and Password required" });
    }
    const findAdmin = await User.findOne({ email, role: "admin" });
    if (!findAdmin) {
      return res.status(404).json({ success:false, message: "Admin not found" });
    }
    const isMatch = await bcrypt.compare(password, findAdmin.password);
    if (!isMatch) {
      return res.status(401).json({ success:false, message: "Invalid password" });
    }
    const token = await creatToken(findAdmin._id);
    res.cookie("adminToken", token, {
      path: "/",
      httpOnly: true,
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90), 
      sameSite: "none",
      secure: true,
    });

    return res.json({
      message: "Admin login successful",
     success:true
    });

  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({success:false , message: "Server error",error: error.message });
  }
};



export const getAdmin = async(req,res)=>{
  return res.status(200).json({success:true})
}












