import mongoose from "mongoose";

 const F_QSchema= mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    des:{
        type:String,
        required:true,
        trim:true
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{timestamps:true});

const F_Q= mongoose.model("f_q",F_QSchema);

export default F_Q;
