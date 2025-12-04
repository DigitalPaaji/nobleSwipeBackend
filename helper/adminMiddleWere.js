import User from "../models/userModel.js";
import { verifyToken } from "./token.js";


export const verifyAdmin = async (req, res, next) => {
  try {
    const adminToken = req.cookies.adminToken;

    if (!adminToken) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const id = await verifyToken(adminToken);
    if (!id) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }

    const findAdmin = await User.findOne({ _id: id, role: "admin" });

    if (!findAdmin) {
      return res.status(404).json({ success: false, message: "Admin not found" });
    }

    req.admin = findAdmin; 
    next();

  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
