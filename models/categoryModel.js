import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      trim: true,
      required: [true, "Category name is required"],
      unique: true,
      minlength: [3, "Category name must be at least 3 characters"],
      maxlength: [50, "Category name cannot exceed 50 characters"],
    },

    img: {
      type: String,
      required: [true, "Category image is required"],
      trim: true,
    },
    showontop:{
      type:Boolean,
      default:false
    }
  },{ timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
