import express from "express";
import { getBanners,getBestSaller,getCategory, getF_Q, getNavCat, getProductByCategory, getPunjabSeris, getVideos } from "../controller/allGetController.js";
 
const route = express.Router();

route.get("/banners",getBanners);
route.get("/category",getCategory)
route.get("/productbycat/:id",getProductByCategory)
route.get("/f_q",getF_Q)
route.get("/videos",getVideos)
route.get("/navlinks",getNavCat)
route.get("/bestsaller",getBestSaller)
route.get("/punjab-series",getPunjabSeris)
export default route;