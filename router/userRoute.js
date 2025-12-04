import express from "express"
import { createAdmin, getAdmin, loginAdmin } from "../controller/userController.js";
import { verifyAdmin } from "../helper/adminMiddleWere.js";

const route = express.Router();


route.post("/create/admin",createAdmin)
route.post("/login/admin",loginAdmin)
route.get("/verify/admin",verifyAdmin,getAdmin)

export default route;