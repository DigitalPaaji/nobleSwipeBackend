import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    video: {
      type: String,
      trim: true,
      required: true,
    },
  },
  { timestamps: true }
);

 const Video= mongoose.model("Video", videoSchema);
 export default Video
