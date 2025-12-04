import { removeImage } from "../helper/removeImage.js";
import Banner from "../models/bannerModel.js";


export const createBanner = async (req, res) => {
  try {
    const { heading, description } = req.body;

    const imageDesktop = req.files.desktopImage?.[0];
    const imageMobile = req.files.mobileImage?.[0];

   
    if (!imageDesktop || !imageMobile) {
      return res.status(400).json({
        success: false,
        message: "Both desktop and mobile images are required",
      });
    }

   
    const desktopPath = imageDesktop.path; 
    const mobilePath = imageMobile.path;

   
    const banner = await Banner.create({
      heading,
      description,
      imageDesktop: desktopPath,
      imageMobile: mobilePath,
    });

    return res.status(201).json({
      success: true,
      message: "Banner created successfully",
      data: banner,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getAllBanner= async(req,res)=>{
    try {
        const banners = await Banner.find();
if(!banners){
                return res.status(400).json({success:false,message:"Banner Not Found"})

}

        return res.status(200).json({success:true,banners})

    } catch (error) {
                return res.status(500).json({success:false,message:error.message})

    }
}

export const toggleBanner = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid banner ID" });
    }

    const banner = await Banner.findById(id);
   
    if (!banner) {
      return res.status(404).json({ success: false, message: "Banner not found" });
    }

    banner.isActive = !banner.isActive;
    await banner.save();

    return res.status(200).json({
      success: true,
      message: "Status updated",
    });

  } catch (error) {
 
    return res.status(500).json({ success: false, message: "Server error" });
  }
};



export const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || id.length !== 24) {
      return res.status(400).json({ success: false, message: "Invalid banner ID" });
    }
    const banner = await Banner.findById(id);

    if (!banner) {
      return res.status(404).json({ success: false, message: "Banner not found" });
    }
    removeImage(banner.imageDesktop);
    removeImage(banner.imageMobile);

    await banner.deleteOne();
    
    return res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};




