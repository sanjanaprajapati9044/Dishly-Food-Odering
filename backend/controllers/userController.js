import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import validator from 'validator'

//Create token 
const createToken =  (_id) =>{
  return jwt.sign({_id},process.env.JWT_SECRET);
}


// register user
const registerUser = async(req, res)=>{
  const {name, email, password} = req.body
  try {
    const exists = await userModel.findOne({email});

    if (exists){
      return res.json({succes:false, message:"User already Exists"});
    }
    
    // validating email format and strong password
    if (!validator.isEmail(email)){
      return res.json({success:false, message:"Enter a valid email"});
    }

    //hasing password
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name:name,
      email:email,
      password:hashedPassword,
    })

    const user = await newUser.save();
    const token = createToken(user._id)
    return res.status(200).json({success:true, token, user, message:"User Created successfully"})

  } catch (error) {
   
    res.json({success:false, message:error.message});
  }
}

// login User 
const loginUser = async (req, res)=>{
  const {email, password} = req.body
  
  try {
    const user = await userModel.findOne({email})
    if(!user){
      return res.json({success:false,message:"User is not exists"});
    }

    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch){
      return res.json({success:false, message:"invalid  credentials"})
    }

    const token = createToken(user._id);
    return res.json({success:true, token})

  } catch (error) {
    
    res.json({success:false,message:error.message})
  }

}

const adminLogin = async(req, res) => {
  try {
    const {email, password} = req.body;

    if(email === process.env.EMAIL && password === process.env.PASSWORD){

      const admin = await userModel.findOne({email})
      
      if(!admin){
        const createAdmin = await userModel.create({
          email, password
        });
        const token = createToken(createAdmin._id);
        return res.status(200).json({massage:"Login Successful",success:true, token});
      }
      
      const token = createToken(admin._id);
      return res.status(200).json({massage:"Login Successful",success:true, token});
    }else{
      return res.status(400).json({massage:"Invalid credential", success:false,})
    }

  } catch (error) {
    return res.status(500).json({success:false,message:error.message})
  }
}


export {registerUser,loginUser,adminLogin}