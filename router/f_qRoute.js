import express from "express";
import { verifyAdmin } from "../helper/adminMiddleWere.js";
import { createFandQ, deleteFandQ, getAllFandQ, toglefandQ } from "../controller/f_qController.js";

const route = express.Router();

route.post("/create",verifyAdmin,createFandQ);
route.get("/get",verifyAdmin,getAllFandQ);
route.put("/update-status/:id",verifyAdmin,toglefandQ);
route.delete("/delete/:id",verifyAdmin,deleteFandQ);

export default route