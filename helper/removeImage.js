import path from "path"
import fs from "fs";

export const removeImage = async(imgpath)=>{
const imgfullpath= await path.join(process.cwd(),imgpath);
fs.promises.unlink(imgfullpath);
}