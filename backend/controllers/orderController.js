import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";
// import "dotenv/config";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Placing user order for frontend
const placeOrder = async (req, res) => {
  const frontend_url = process.env.FRONTEND_URL;
  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });
    await newOrder.save();

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: "Delivery charges ",
        },
        unit_amount:40*100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items: line_items,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
  
};

// verify order
const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success == "true") {
      const order = await orderModel.findByIdAndUpdate(orderId, {
        payment: true,
      });
      if (!order) {
        return res.json({ success: false, message: "Order not found" });
      }
      await userModel.findByIdAndUpdate(order.userId, { cartData: {} });
      res.json({ success: true, message: "paid" });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.json({ success: false, message: "Not paid" });
    }
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};


//user order for frontend 
const userOrders = async (req, res) => {
    try{
      const orders = await orderModel.find({userId:req.body.userId});
      res.json({success:true,data:orders})
    }catch(error){
      console.log(error.message)
      res.json({success:false,message:error.message})
    }
}

// list orders
const orderList = async (req, res) => {
  try {
    const orders = await orderModel.find({})
    res.json({success:false,data:orders})
  } catch (error) {
    console.log(error.message);
    res.json({success:false,message:error.message})
  }
}

//update order status  from admin panel
const updateStatus = async(req,res)=>{
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status});
    res.json({success:true, message:"status updated"})
  } catch (error) {
    console.log(error);
    res.json({success:false,message:error.message})
  }
}
export { placeOrder, verifyOrder, userOrders, orderList, updateStatus  };
