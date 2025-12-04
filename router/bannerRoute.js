import express from "express";
import { createBanner, deleteBanner, getAllBanner, toggleBanner } from "../controller/bannerController.js";
import uploadImage from "../helper/multerImage.js";
import { verifyAdmin } from "../helper/adminMiddleWere.js";
const route = express.Router();


route.post("/post",verifyAdmin,uploadImage.fields([{ name: "desktopImage", maxCount: 1 },
  { name: "mobileImage", maxCount: 1 }]),createBanner);
route.get("/get",verifyAdmin,getAllBanner)
route.put("/status/:id",verifyAdmin,toggleBanner);
route.delete("/delete/:id",verifyAdmin,deleteBanner)


export default route;