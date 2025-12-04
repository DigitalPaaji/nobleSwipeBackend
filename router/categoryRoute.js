import express from "express";

import { verifyAdmin } from "../helper/adminMiddleWere.js";
import { CreateCategory, deletCategory, getCategory, toggleStatus } from "../controller/categoryController.js";
import uploadImage from "../helper/multerImage.js";
const route = express.Router();

route.post("/create",verifyAdmin,uploadImage.single("image"),CreateCategory)
route.get("/get",getCategory)
route.delete("/delete/:id",verifyAdmin,deletCategory)
route.put("/toggle/:id",verifyAdmin,toggleStatus)



export default route;