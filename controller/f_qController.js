import F_Q from "../models/f&q.js";

export const createFandQ = async (req, res) => {
  try {
    const { title, des } = req.body;
    if (!title || !des) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const f_q = await F_Q.create({
      title: title.trim(),
      des: des.trim()
    });

    return res.status(201).json({
      success: true,
      message: "FAQ created successfully",
      data: f_q,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

export const getAllFandQ= async(req,res)=>{
    try {
        const FandQ= await F_Q.find();
        if(!FandQ){
            return res.status(400).json({success:false,message:"F&Q not found"})
        }
   
        return res.status(200).json({
            success:true,
            FandQ
        })


    } catch (error) {
                  return res.status(500).json({success:false,message:error.message})
  
    }
}


export const toglefandQ = async (req, res) => {
  try {
    const { id } = req.params;

    const faq = await F_Q.findById(id);

    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not found",
      });
    }

    faq.isActive = !faq.isActive;
    await faq.save();

    return res.status(200).json({
      success: true,
      message: "FAQ status updated",
     
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

export const deleteFandQ = async (req, res) => {
  try {
    const { id } = req.params;

    const faq = await F_Q.findById(id);

    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not found",
      });
    }

    await faq.deleteOne();

    return res.status(200).json({
      success: true,
      message: "FAQ deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};




