import Banner from "../models/bannerModel.js";
import Category from "../models/categoryModel.js";
import Video from "../models/clientVideoModel.js";
import F_Q from "../models/f&q.js";
import Product from "../models/productModel.js";

export const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find({ isActive: true });
    if (!banners) {
      return res
        .status(400)
        .json({ success: false, message: "banner not found" });
    }
    return res.status(200).json({ success: true, banners });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getCategory = async (req, res) => {
  try {
    const allcategory = await Category.find();
    if (!allcategory) {
      return res
        .status(400)
        .json({ success: false, message: "category not found" });
    }
    return res.status(200).json({ success: true, allcategory });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductByCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.find({ category: id }).populate("category");
    const category = await Category.findById(id);

    return res.status(200).json({
      success: true,
      products,
      category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const getF_Q = async (req, res) => {
  try {
    const fandqs = await F_Q.find({ isActive: true });
    if (!fandqs) {
      return res.status(400).json({ success: false, message: "F&Q not found" });
    }
    return res.status(200).json({ success: true, fandqs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find();
    if (!videos) {
      return res
        .status(400)
        .json({ success: false, message: "videos not Found" });
    }
    return res.status(200).json({ success: true, videos });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getNavCat = async (req, res) => {
  try {
 const category = await Category.find({ showontop: true }).sort({ createdAt: -1 });

    if (!category) {
      return res.status(400).json({ success: false, message: "not found" });
    }
    return res.status(200).json({ success: true, category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getBestSaller = async (req, res) => {
  try {
    const products = await Product.find({isActive:true})
      .sort({ orderCount: -1 }) 
      .limit(10).select("title images slug");               

    return res.status(200).json({
      success: true,
      products,
    });

  } catch (error) {
  
    return res.status(500).json({
      success: false,
      message:error.message,
    });
  }
};

export const getPunjabSeris = async (req, res) => {
  try {
    const products = await Product.find({
      isActive: true,
      category: "692ec49b1d248da6d21ca2f7"
    }).select("title images slug");

    return res.status(200).json({
      success: true,
      products,
    });

  } catch (error) {
    console.error("getPunjabSeris Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};
