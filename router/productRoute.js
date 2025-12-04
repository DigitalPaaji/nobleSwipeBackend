import express from "express";
import { verifyAdmin } from "../helper/adminMiddleWere.js";
import { addColor, createProduct,deletDetails,deleteProduct,getAllProducts,getOnlyColors ,getProduct,removeColor, toggleUpdate, updateDetails, updateProduct} from "../controller/ProductController.js";
import uploadImage from "../helper/multerImage.js";
const route = express.Router();

route.post("/create",verifyAdmin,uploadImage.array("images"),createProduct)
route.post("/add-color/:id",verifyAdmin,uploadImage.single("image"),addColor)



route.get("/color/:id",verifyAdmin,getOnlyColors)
route.get("/all-product",verifyAdmin,getAllProducts)
route.get("/single-product/:id",verifyAdmin,getProduct)

route.put("/update-details/:id",verifyAdmin,updateDetails)
route.put("/update-color/:id",verifyAdmin,removeColor)
route.put("/toggle-status/:id",verifyAdmin,toggleUpdate)
route.put("/update-product/:id",verifyAdmin,uploadImage.array("newImages"),updateProduct)
route.put("/delete-details/:id",verifyAdmin,deletDetails)

route.delete("/delete-product/:id",verifyAdmin,deleteProduct)



export default route