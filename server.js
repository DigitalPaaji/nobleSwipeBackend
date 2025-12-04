import express, { json } from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./router/userRoute.js";
import bannerRoutes from "./router/bannerRoute.js";
import categoryRoutes from "./router/categoryRoute.js";
import videoRoutes from "./router/videoRoute.js";
import fqRoutes from "./router/f_qRoute.js";
import productRoutes from "./router/productRoute.js";
import getallRoutes from "./router/getRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path"
dotenv.config();
 

const app = express();
app.use(express.json());
app.use(cors({
     origin: [process.env.FROENTEND], 
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}))

app.use(cookieParser());
app.use("/uploads",express.static(path.join(process.cwd(),"uploads")));
// app.use("/uploads/video",express.static(path.join(process.cwd(),"uploads/video")));


app.use("/v1/user",userRoutes)
app.use("/v1/admin/banner",bannerRoutes)
app.use("/v1/admin/category",categoryRoutes)
app.use("/v1/admin/video",videoRoutes)
app.use("/v1/admin/f_q",fqRoutes)
app.use("/v1/admin/product",productRoutes)




// all

app.use("/v1/get",getallRoutes)





const PORT = process.env.PORT;

   mongoose.connect(process.env.DB_URL).then(()=>{
app.listen(PORT,()=>{
 console.log(`server running on http://localhost:${PORT}`)
})
})








