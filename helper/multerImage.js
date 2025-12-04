import multer from "multer";
import sharp from "sharp";
import fs from "fs";


const uploadsDir = "uploads";
if( !fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir, { recursive: true })
}


const storage= multer.diskStorage({
    destination :(req,file,cb)=>{
        cb(null,"uploads")
    },
    filename:(req,file,cb)=>{
   const ext = file.originalname.split(".").pop();
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e5);
    cb(null, `${unique}.${ext}`);
    }
})


const uploadImage=multer({
    storage,
      limits: {
    fileSize: 5 * 1024 * 1024 
  }
})

export default uploadImage;