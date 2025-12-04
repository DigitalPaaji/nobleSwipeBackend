import { removeImage } from "../helper/removeImage.js";
import Product from "../models/productModel.js";


export const createProduct = async (req, res) => {
  try {
    const { title, oldprice, price, category, des, details, isActive } = req.body;
    if (!title || !oldprice || !price || !category || !des) {
      return res
        .status(400)
        .json({ success: false, message: "Enter All data" });
    }
    const images = req.files ? req.files.map((item) => item.path) : [];
    const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");


   const newProduct = new Product({
  title,
  slug,
  oldprice,
  price,
  category,
  des,
  details: details || [],
  isActive,
  images,
});

await newProduct.save(); 
    return res
      .status(201)
      .json({ success: true, message: "Card created", newProduct });
  } catch (error) {
    console.log(error)
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addColor = async (req, res) => {
  try {
    const { colorname } = req.body;
    const { id } = req.params;

    if ( !colorname ) {
      return res.status(400).json({
        success: false,
        message: "Color name is required",
      });
    }

     const image= req.file.path;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    product.color.push({name:colorname,image});

    await product.save();

    return res.status(201).json({
      success: true,
      message: "Color added successfully",
    
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getOnlyColors = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!id || id.length !== 24) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

 
    const product = await Product.findById(id).select("color");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      colors: product.color || [],
    });

  } catch (error) {
    console.error("Get colors error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const removeColor = async (req, res) => {
  try {
    const { colorid } = req.body;
    const id = req.params.id;

    if (!colorid) {
      return res.status(400).json({
        success: false,
        message: "Color ID is required",
      });
    }

    // Find Product
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Find the color to delete
    const colorToDelete = product.color.find(
      (item) => item._id.toString() === colorid
    );

    if (!colorToDelete) {
      return res.status(404).json({
        success: false,
        message: "Color not found",
      });
    }

    // Filter out deleted color
    product.color = product.color.filter(
      (item) => item._id.toString() !== colorid
    );

    await product.save();

   
    try {
      await removeImage(colorToDelete.image);
    } catch (err) {
      console.log("Image deletion error:", err.message);
    }

    return res.status(200).json({
      success: true,
      message: "Color removed successfully",
   
    });

  } catch (error) {
    console.log("Remove color error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while removing color",
    });
  }
};

export const getAllProducts= async(req,res)=>{
  try {
    const products = await Product.find();

    if(!products){
      
      return res.status(400).json({success:false,mesage:"Product not Found"})
    }
    return res.status(200).json({success:true,products})
  } catch (error) {
    
    return res.status(500).json({success:false,mesage:error.mesage})
  }
}

export const toggleUpdate= async(req,res)=>{
  try {
    const {id} = req.params;
    
    const product = await Product.findById(id);
    product.isActive = !product.isActive;

    await product.save()
    return res.status(200).json({success:true,message:"Status updated successfully"})



  } catch (error) {
        return res.status(500).json({success:false,message:error.message})

  }
}

export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).populate("category");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      product,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { 
      title,
      slug,
      oldprice,
      price,
      category,
      des,
      isActive,
      deletedImages = [] 
    } = req.body;

    const newImages = req.files?.map((item) => item.path) || [];
    const { id } = req.params;

    // Find product
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Update fields
    product.title = title;
    product.slug = slug;
    product.oldprice = oldprice;
    product.price = price;
    product.category = category;
    product.des = des;
    product.isActive = isActive;

    // Delete old images (physically)
    if (deletedImages.length > 0) {
      for (const img of deletedImages) {
        await removeImage(img); // Your custom function
      }
    }

    // Filter out deleted images from DB
    const filteredImages = product.images.filter(
      (img) => !deletedImages.includes(img)
    );

    // Final image list
    const allImages = [...filteredImages, ...newImages];
    product.images = allImages;

    // Save updated product
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });

  } catch (error) {
    console.error("Update product error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};


export const updateDetails = async (req, res) => {
  try {
    const { title, value } = req.body;
    const { id } = req.params;

    if (!title || !value) {
      return res.status(400).json({
        success: false,
        message: "Title and Value are required",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    product.details.push({ title, value });
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Details updated successfully"});
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};


export const deletDetails = async (req, res) => {
  try {
    const { detailId } = req.body;
    const { id } = req.params;
     if (!detailId) {
      return res.status(400).json({
        success: false,
        message: "detailId is required",
      });
    }
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
     const beforeCount = product.details.length;
    product.details = product.details.filter(
      (item) => item._id.toString() !== detailId
    );
    const afterCount = product.details.length;
    if (beforeCount === afterCount) {
      return res.status(404).json({
        success: false,
        message: "Detail not found",
      });
    }
    await product.save();
    return res.status(200).json({
      success: true,
      message: "Detail deleted successfully",
     
    });
  } catch (error) {
    console.error("Delete detail error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    
    if (Array.isArray(product.color) && product.color.length > 0) {
      const colorImages = product.color.map((item) => item.image);
      for (const img of colorImages) {
        await removeImage(img);
      }
    }

    
    if (Array.isArray(product.images) && product.images.length > 0) {
      for (const img of product.images) {
        await removeImage(img);
      }
    }
    await product.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {
    console.error("Delete product error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};




