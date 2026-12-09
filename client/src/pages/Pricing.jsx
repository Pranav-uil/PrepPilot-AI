import React, { useState } from 'react'
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react";
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setUserdata } from '../redux/userSlice';
function Pricing() {

    const navigate = useNavigate()
      const [selectedPlan, setSelectedPlan] = useState("free");
       const [loadingPlan, setLoadingPlan] = useState(null); 
        const dispatch = useDispatch()
    const plans = [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      credits: 100,
      description: "Perfect for beginners starting interview preparation.",
      features: [
        "100 AI Interview Credits",
        "Basic Performance Report",
        "Voice Interview Access",
        "Limited History Tracking",
      ],
      default: true,
    },
    {
      id: "basic",
      name: "Starter Pack",
      price: "₹100",
      credits: 150,
      description: "Great for focused practice and skill improvement.",
      features: [
        "150 AI Interview Credits",
        "Detailed Feedback",
        "Performance Analytics",
        "Full Interview History",
      ],
    },
    {
      id: "pro",
      name: "Pro Pack",
      price: "₹500",
      credits: 650,
      description: "Best value for serious job preparation.",
      features: [
        "650 AI Interview Credits",
        "Advanced AI Feedback",
        "Skill Trend Analysis",
        "Priority AI Processing",
      ],
      badge: "Best Value",
    },
  ];

  // This function handles the entire payment process on your frontend using Razorpay.
//   In simple words, when a user clicks the Buy button on a plan (Basic or Pro), this function:
// 1. Identifies which plan the user selected.
// 2. Sends payment details to your backend.
// 3. Receives a Razorpay order ID.
// 4. Opens the Razorpay payment window.
// 5. Gets payment details after successful payment.
// 6. Sends those details to your backend for verification.
// 7. Updates the user's credits.
// 8. Redirects the user to the home page.
const handlePayment = async (plan) => {
    try {
      setLoadingPlan(plan.id)

      const amount =  
      plan.id === "basic" ? 100 :
      plan.id === "pro" ? 500 : 0;

      // Create Order: Your backend tells Razorpay that a customer wants to make a payment. When a user clicks the Buy button, your backend creates an order using Razorpay.
//Payment Done: The customer actually completes the payment successfully.
      // Send request to backend using Axios
      // Your backend creates a Razorpay order using  thi line in  payment.controller.js (const order = await razorpay.orders.create(options);) and sends its details back to the frontend. Axios stores this response inside the result variable.
      const result = await axios.post(serverUrl + "/api/payment/order" , {
        // Data sent to backend
        planId: plan.id,
        amount: amount,
        credits: plan.credits,
      },{withCredentials:true})
      // This prints the backend response in the browser console.
      console.log(result.data);
      

      // result = Complete Axios response.
// result.data = Actual response body sent by your backend.
// result.data.id = Razorpay order ID.
// Now you are creating an object named options.
//This object contains all the information Razorpay needs to open its checkout window.
// Razorpay Checkout expects the amount in paise.(Checkout in Razorpay means the payment window/interface where the customer actually makes the payment.)

      const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: result.data.amount,
      currency: "INR",
      // This is the name displayed in the Razorpay Checkout window.
      name: "PrepPilot.AI",
      description: `${plan.name} - ${plan.credits} Credits`,
      order_id: result.data.id,

      // handler is a callback function provided to Razorpay Checkout.
      //it executes when Razorpay Checkout successfully completes a payment and returns the payment response. The response parameter contains payment information.
      // response contains   {
  // razorpay_payment_id: "pay_ABC123",
  // razorpay_order_id: "order_ABC123",
  // razorpay_signature: "xyz123" }
  // Notice that these are exactly the above  three values your backend needs for signature verification.
      handler:async function (response) {
        console.log(response);
        
        const verifypay = await axios.post(serverUrl + "/api/payment/verify" ,response , {withCredentials:true})
        // Update the globally stored user information with the latest information received from the backend.
        dispatch(setUserdata(verifypay.data.user))

          alert("Payment Successful 🎉 Credits Added!");
          navigate("/")

      },
      // This controls the primary theme color of the Razorpay Checkout interface. #10b981 is a green color.
      theme:{
        color: "#10b981",
      },

      }

      // This creates a new Razorpay Checkout instance.
      // Think of it like creating a Razorpay payment window with all the required payment details.
      // rzp → Variable holding the Razorpay Checkout instance.

  
      const rzp = new window.Razorpay(options)
      rzp.open()

      setLoadingPlan(null);
    } catch (error) {
     console.log(error)
     setLoadingPlan(null);
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50 py-16 px-6'>
     <div className='max-w-6xl mx-auto mb-14 flex items-start gap-4'>
        <button onClick={() => navigate("/")} className='mt-2 p-3 rounded-full bg-white shadow hover:shadow-md transition'>
          <FaArrowLeft className='text-gray-600' />
        </button>
        <div className="text-center w-full">
          <h1 className="text-4xl font-bold text-gray-800">
            Choose Your Plan
          </h1>
          <p className="text-gray-500 mt-3 text-lg">
            Flexible pricing to match your interview preparation goals.
          </p>
        </div>
     </div>

       <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
        {
          plans.map((plan) => {
           const isSelected = selectedPlan === plan.id
           return (
      <motion.div key={plan.id}
        whileHover={!plan.default && { scale: 1.03 }}
        onClick={() => !plan.default && setSelectedPlan(plan.id)}

        className={`relative rounded-3xl p-8 transition-all duration-300 border 
          ${isSelected
            ? "border-emerald-600 shadow-2xl bg-white"
            : "border-gray-200 bg-white shadow-md"
          }
          ${plan.default ? "cursor-default" : "cursor-pointer"}
        `}>
            {/* Badge */}
      {plan.badge && (
        <div className="absolute top-6 right-6 bg-emerald-600 text-white text-xs px-4 py-1 rounded-full shadow">
          {plan.badge}
        </div>
      )}

        {/* Default Tag */}
      {plan.default && (
        <div className="absolute top-6 right-6 bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full">
          Default
        </div>
      )}

      {/* Plan Name */}
    <h3 className="text-xl font-semibold text-gray-800">
      {plan.name}
    </h3>

    {/* Price */}
    <div className="mt-4">
      <span className="text-3xl font-bold text-emerald-600">
        {plan.price}
      </span>
      <p className="text-gray-500 mt-1">
        {plan.credits} Credits
      </p>
    </div>

    {/* Description */}
    <p className="text-gray-500 mt-4 text-sm leading-relaxed">
      {plan.description}
    </p>

    {/* Features */}
    <div className="mt-6 space-y-3 text-left">
      {plan.features.map((feature, i) => (
        <div key={i} className="flex items-center gap-3">
          <FaCheckCircle className="text-emerald-500 text-sm" />
          <span className="text-gray-700 text-sm">
            {feature}
          </span>
        </div>
      ))}
    </div>

    
      {!plan.default && 
      <button  
       disabled={loadingPlan === plan.id}
      onClick={(e) => {
      e.stopPropagation();
      if (!isSelected) {
        setSelectedPlan(plan.id)
      } else {
        handlePayment(plan)
      }
    }} className={`w-full mt-8 py-3 rounded-xl font-semibold transition ${isSelected
      ? "bg-emerald-600 text-white hover:opacity-90"
      : "bg-gray-100 text-gray-700 hover:bg-emerald-50"
      }`}>
 {loadingPlan === plan.id ? "Processing...": isSelected
    ? "Proceed to Pay"
    : "Select Plan"} 
      </button>
    }
              </motion.div>
           )
             })
        }

       </div>

    </div>
  )
}

export default Pricing  