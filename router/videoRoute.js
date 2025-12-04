import express from "express";
import { verifyAdmin } from "../helper/adminMiddleWere.js";
import { createVideo, deleteVideo, getVideo, streamVideo } from "../controller/videoController.js";
import { uploadVideo } from "../helper/multerVideo.js";
const route = express.Router();


route.post("/upload",verifyAdmin,uploadVideo,createVideo)
route.get("/get",getVideo)
route.get("/stream/:filename",streamVideo)

route.delete("/delete/:id",verifyAdmin,deleteVideo)


 

export default route;