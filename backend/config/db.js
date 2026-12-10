import mongoose from "mongoose";

export const connectDB = async ()=>{
   try {
     await mongoose.connect(process.env.MONGOURL,{
        serverSelectionTimeoutMS: 8000,
     })
     console.log("DB connected");
     
   } catch (error) {
    console.log("eerrrr",error)
   }
   
}