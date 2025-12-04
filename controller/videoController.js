import Video from "../models/clientVideoModel.js";
import fs from "fs";
import path from "path";
import { removeImage } from "../helper/removeImage.js";


export const createVideo=async(req,res)=>{
    try {
          if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Video file is required",
      });
    }
const { filename } = req.file;
 const newVideo = await Video.create({
      video: filename,
    });

     return res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
    });
    } catch (error) {
        
    return res.status(500).json({
      success: false,
      message: "Upload failed",
      error: error.message,
    });


    }
}



export const deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const video = await Video.findById(id);

    if (!video) {
      return res.status(404).json({ success: false, message: "Video not found" });
    }

    removeImage(`/uploads/videos/${video.video}`);
    await video.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Video deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};


export const streamVideo = async (req, res) => {
  try {
    const { filename } = req.params;

    const videoPath = path.join(process.cwd(), "uploads/videos", filename);

    if (!fs.existsSync(videoPath)) {
      return res.status(404).json({ success: false, message: "Video not found" });
    }

    const stats = fs.statSync(videoPath);
    const fileSize = stats.size;

    const range = req.headers.range;

    // FIX: if no range header → return 400 with correct message
    if (!range) {
      return res.status(400).send("Range header required");
    }

    // Example range: "bytes=1000-"
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    if (start >= fileSize) {
      return res.status(416).send(`Requested range not satisfiable`);
    }

    const contentLength = end - start + 1;

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": contentLength,
      "Content-Type": "video/mp4",
    });

    const stream = fs.createReadStream(videoPath, { start, end });
    stream.pipe(res);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Streaming failed",
      error: error.message,
    });
  }
};


export const getVideo = async(req,res)=>{
    try {
        const video = await Video.find();

  if(!video){
    return res.status(400).json({success:false,message:"Video not Found"})
  }

  return res.status(200).json({success:true,video})

    } catch (error) {
            return res.status(500).json({success:false,message:error.message})

    }
}



