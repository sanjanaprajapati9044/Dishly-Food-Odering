import foodModel from "../models/foodModel.js";
import cloudinary from '../middleware/cloudinary.js'
import fs from 'fs'


//add food Item
const addFood = async (req, res)=>{
 
    const image = req.file.path
    console.log(image)
    
    if(!image){
       return res.statust(400).json({succes:false,message:"image required"}) 
    }
    
    const result = await cloudinary.uploader.upload(image,{
        folder:'food'
    });
    
    console.log(result)
    const food = new foodModel({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        category:req.body.category,
        image:result.secure_url,
        public_id:result.public_id
    })

    try {
        await food.save();
        res.json({success:true, message:"Food Added"});
    } catch (error) {
        console.log(error.message);
        res.json({success:false,message:error.message});
    }
}

// all food list 
const listFood = async(req, res)=>{
   try {
    const foods = await foodModel.find({});
    res.json({success:true, data:foods});

   } catch (error) {
    console.log(error.message)
    res.json({succes:false,message:error.message})
   } 
}


//remove Food Item
const removeFood = async(req, res)=>{
    try {
        const food = await foodModel.findById(req.body._id);
        if(!food){
            return ({success:false,message:"Food not Found"})
        }
        
        fs.unlink(`uploads/${food.image}`,()=>{})
        await foodModel.findByIdAndDelete(req.body._id);
        res.json({success:true,message:"Food Removed"})
    } catch (error) {
       console.log(error.message) 
       res.json({success:false,message:error.message});
    }
}
export {addFood, listFood,removeFood}