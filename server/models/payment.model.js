 import mongoose from "mongoose"
 
 const paymentSchema = new mongoose.Schema({
      userId: {
       type: mongoose.Schema.Types.ObjectId,
       // This tells Mongoose that the stored ObjectId refers to a document in the User model.                                    
       ref: "User",
       // This means every document must have a userId.
       required: true,
     },
     planId: String,
     amount: Number,
     credits: Number,
     razorpayOrderId: String,
     razorpayPaymentId: String,
     status: {
       type: String,
       enum: ["created", "paid", "failed"],
       default: "created",
     },
 },{timestamps:true})
 
 // creating payment model
 const Payment = mongoose.model("Payment",paymentSchema)
 
 export default Payment