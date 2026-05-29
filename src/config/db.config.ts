import mongoose from "mongoose";

export const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI as string)
        console.log("Mognodb connected successfully")
    }catch(err){
       console.log(err);
       console.log("Mongodb not connected");
    }
}