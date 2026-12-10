import mongoose from "mongoose";

export const connectDB = async ()=>{
   try {
     await mongoose.connect('mongodb+srv://sanjanaprajapati:BesAzcrEL6Z3P4tb@cluster0.ax2rozd.mongodb.net/dishly',{
        serverSelectionTimeoutMS: 8000,
     })
     console.log("DB connected");
     
   } catch (error) {
    console.log("eerrrr",error)
   }
   
}