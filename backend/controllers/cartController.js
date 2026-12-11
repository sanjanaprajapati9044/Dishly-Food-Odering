import userModel from '../models/userModel.js'

//add items to usser cart
const addToCart = async (req,res) => {
  try {
    let userData = await userModel.findById(req.body.userId)
    let cartData = await userData.cartData;

    if(!cartData[req.body._id]){
        cartData[req.body._id] = 1 ;
    }else{
        cartData[req.body._id] += 1 ;
    }

    await userModel.findByIdAndUpdate(req.body.userId,{cartData});
    res.json({success:true, message:"Added to cart"});
  } catch (error) {
    console.log(error);
    res.json({success:false, message:error.message})
  }

}

//remove items from cart
const removeFromCart = async (req, res)=> {
  try {
    let userData = await userModel.findById(req.body.userId);
    const cartData = await userData.cartData;
    if(cartData[req.body._id]>0){
        cartData[req.body._id] -= 1;
    }

  await userModel.findByIdAndUpdate(req.body.userId,{cartData});
  res.json({success:true, message:"removed from cart"})
  } catch (error) {
    console.log(error.message)
    res.json({success:true, message:"removed from cart"})
  }
}

//fetch user cart data  

const getUserCart = async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    const cartData = await userData.cartData;
    res.json({success:true, cartData})
  } catch (error) {
    console.log(error.message)
    res.json({message:error.message,success:false,})
  }
}

export {addToCart, removeFromCart, getUserCart}