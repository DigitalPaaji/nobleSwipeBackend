import { removeImage } from "../helper/removeImage.js";
import Category from "../models/categoryModel.js";

export const CreateCategory = async (req, res) => {
  try {
    const { category } = req.body;
    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Category image is required",
      });
    }
    const img = req.file.path;
    const existing = await Category.findOne({ category: category.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Category already exists",
      });
    }
    const newCat = await Category.create({
      category: category.toLowerCase().trim(),
      img,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: newCat,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getCategory= async(req,res)=>{
    try {
        const category = await Category.find();
        if(!category){
  return res.status(400).json({success:false,message:"category not found"})
        }
       return res.status(200).json({success:true,category})



    } catch (error) {
          return res.status(500).json({success:false,message:error.message})

    }
}
export const deletCategory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "Category ID missing" });
    }
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    if (category.img) {
      await removeImage(category.img);
    }
    await category.deleteOne();
    return res.status(200).json({
      success: true,
      message: "Category deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

export const toggleStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    category.showontop = !category.showontop;

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Status toggled successfully",
      category,
    });

  } catch (error) {
    console.error("Toggle Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};




