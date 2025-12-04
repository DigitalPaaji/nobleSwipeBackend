import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      trim: true,
      required: [true, "Heading is required"],
      minlength: [3, "Heading must be at least 3 characters"],
      maxlength: [100, "Heading cannot exceed 100 characters"],
    },

    description: {
      type: String,
      trim: true,
      required: [true, "Description is required"],
      minlength: [5, "Description must be at least 5 characters"],
      maxlength: [500, "Description cannot exceed 500 characters"],
    },

    imageDesktop: {
      type: String,
      required: [true, "Desktop image URL is required"],
      trim: true,
    },

    imageMobile: {
      type: String,
      required: [true, "Mobile image URL is required"],
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

   

  },
  { timestamps: true }
);




const Banner = mongoose.model("Banner", bannerSchema);
export default Banner;