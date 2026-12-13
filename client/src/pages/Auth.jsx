import React from 'react'
import { BsRobot } from "react-icons/bs";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setUserdata }  from '../redux/userSlice';

        function Auth({isModel = false}) {
            const dispatch = useDispatch()

        const handleGoogleAuth = async () => {
        try {
            const response = await signInWithPopup(auth,provider)
            let User = response.user
            let name = User.displayName
            let email = User.email
            // Axios is a JavaScript library used to send HTTP requests from your frontend (React) to your backend (Express.js) and receive responses
            const result = await axios.post(serverUrl + "/api/auth/google", {name, email}, {withCredentials:true})
           dispatch(setUserdata(result.data))
            
        } catch (error) {
            console.log(error)
             dispatch(setUserdata(null))
        }
    }

  return (
    <div className={`
      w-full 
      ${isModel ? "py-4" : "min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20"}
    `}>
      <motion.div
       initial={{opacity:0 , y:-200}} 
        animate={{opacity:1 , y:0}} 
        transition={{duration:1.05}}
       className={`
        w-full 
        ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-lg p-12 rounded-[32px]"}
        bg-white shadow-2xl border border-gray-200
      `}>
        <div className='flex items-center justify-center gap-3 mb-6'>
    <div className='bg-black text-white p-2 rounded-lg'>
        <BsRobot size={18}/>
    </div>
    <h2 className='font-semibold text-lg'>PrepPilot.AI</h2>
</div>
   <h1 className='text-2xl md:text-3xl font-semibold text-center leading-snug mb-4'>
                Continue With
                <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                    <IoSparkles size={16}/>
                    AI Interview Coach

                </span>
            </h1>
               <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8'>
               Sign in to access AI-driven mock interviews, monitor your progress, and gain valuable insights into your interview performance.
            </p>
               <motion.button 
                onClick={handleGoogleAuth} // onclick is event handler, which trigger on click button.
               whileHover={{opacity:0.9 , scale:1.05}}
            whileTap={{opacity:1 , scale:0.98}}
            className='w-full flex items-center justify-center gap-3 py-3 bg-black text-white rounded-full shadow-md '>
                <FcGoogle size={20}/>
                Continue with Google

   
            </motion.button>
      </motion.div>
    </div>
  )
}

export default Auth






// import React from 'react'
// import { BsRobot } from "react-icons/bs";
// import { IoSparkles } from "react-icons/io5";
// import { motion } from "motion/react"
// import { FcGoogle } from "react-icons/fc";
// import { signInWithPopup } from 'firebase/auth';
// import { auth, provider } from '../utils/firebase';
// import axios from 'axios';
// import { serverUrl } from '../App';
// import { useDispatch } from 'react-redux';
// import { setUserdata } from '../redux/userSlice';

// function Auth({ isModel = false }) {
//   const dispatch = useDispatch()

//   const handleGoogleAuth = async () => {
//     try {
//       const response = await signInWithPopup(auth, provider)
//       let User = response.user
//       let name = User.displayName
//       let email = User.email
//       // Axios is a JavaScript library used to send HTTP requests from your frontend (React) to your backend (Express.js) and receive responses
//       const result = await axios.post(serverUrl + "/api/auth/google", { name, email }, { withCredentials: true })
//       dispatch(setUserdata(result.data))

//     } catch (error) {
//       console.log(error)
//       dispatch(setUserdata(null))
//     }
//   }

//   const signInCard = (
//     <motion.div
//       initial={{ opacity: 0, y: 8 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.25, ease: "easeOut" }}
//       className={`w-full rounded-xl border border-slate-200/80 bg-white ${
//         isModel
//           ? "max-w-md p-6 sm:p-7"
//           : "max-w-md p-7 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)] sm:p-9"
//       }`}
//     >
//       {/* Brand Header */}
//       <div className="mb-7 flex items-center gap-2.5 select-none">
//         <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)]">
//           <BsRobot size={15} />
//         </div>
//         <span className="text-[15px] font-semibold tracking-tight text-slate-900">
//           PrepPilot<span className="text-indigo-600">.AI</span>
//         </span>
//       </div>

//       {/* Heading & Copy */}
//       <div className="mb-7">
//         <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
//           <IoSparkles size={12} />
//           AI Interview Coach
//         </span>

//         <h1 className="mt-4 text-2xl font-semibold tracking-tight leading-tight text-slate-900 sm:text-[26px]">
//           Sign in to practice your next interview
//         </h1>

//         <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
//           Run AI mock interviews, review your answers, and track how your performance improves over time.
//         </p>
//       </div>

//       {/* Google Auth Action */}
//       <motion.button
//         onClick={handleGoogleAuth} // onclick is event handler, which trigger on click button.
//         whileTap={{ scale: 0.99 }}
//         className="inline-flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 cursor-pointer"
//       >
//         <FcGoogle size={19} />
//         Continue with Google
//       </motion.button>

//       {/* Subtle Trust Footnote */}
//       <div className="mt-6 border-t border-slate-100 pt-5">
//         <p className="text-center text-xs leading-relaxed text-slate-400">
//           We use your Google name and email to create your account. Nothing is posted on your behalf.
//         </p>
//       </div>
//     </motion.div>
//   )

//   // Modal usage: render only the sign-in card without full-page layout chrome.
//   if (isModel) {
//     return (
//       <div className="flex w-full justify-center py-2">
//         {signInCard}
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen w-full bg-slate-50 text-slate-900 lg:grid lg:grid-cols-[1.05fr_1fr]">
//       {/* Left Product Preview Panel (Desktop) */}
//       <aside className="hidden flex-col justify-between border-r border-slate-800 bg-slate-900 px-12 py-12 text-white lg:flex xl:px-16">
//         <div className="flex items-center gap-2.5 select-none">
//           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-[0_1px_2px_rgba(79,70,229,0.3)]">
//             <BsRobot size={15} />
//           </div>
//           <span className="text-[15px] font-semibold tracking-tight text-white">
//             PrepPilot<span className="text-indigo-400">.AI</span>
//           </span>
//         </div>

//         <div className="max-w-lg">
//           <span className="inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-300 ring-1 ring-inset ring-white/10">
//             Structured Interview Prep
//           </span>

//           <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-[1.18] text-white xl:text-[34px]">
//             Answer out loud. Get feedback you can act on.
//           </h2>
//           <p className="mt-3.5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
//             Every session ends with a clear breakdown of what worked and what to tighten before the real interview.
//           </p>

//           {/* Sample Evaluation Card */}
//           <div className="mt-9 rounded-xl border border-white/10 bg-white/[0.03] p-6">
//             <div className="mb-3 flex items-center justify-between">
//               <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
//                 Sample Question
//               </p>
//               <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-inset ring-emerald-400/20 tabular-nums">
//                 8.5/10
//               </span>
//             </div>

//             <p className="text-sm font-medium leading-relaxed text-slate-100 sm:text-[15px]">
//               Walk me through a time you had to debug a problem you didn&apos;t understand at first.
//             </p>

//             <div className="mt-5 border-t border-white/10 pt-5">
//               <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
//                 <IoSparkles size={13} />
//                 AI Feedback
//               </div>
//               <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
//                 <li className="flex items-start gap-2.5">
//                   <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
//                   Clear structure: situation, action, result.
//                 </li>
//                 <li className="flex items-start gap-2.5">
//                   <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
//                   Add one measurable outcome to the ending.
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <p className="text-xs text-slate-500">
//           Practice as often as you like. Your history stays on your account.
//         </p>
//       </aside>

//       {/* Right Sign-In Panel */}
//       <main className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:min-h-0 lg:py-0">
//         {signInCard}
//       </main>
//     </div>
//   )
// }

// export default Auth 