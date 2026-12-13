// import React from "react";
// import Navbar from "../components/Navbar";
// import { useSelector } from "react-redux";
// import { motion } from "motion/react"; 
// import {
//   BsRobot,
//   BsMic,
//   BsClock,
//   BsBarChart,
//   BsFileEarmarkText,
// } from "react-icons/bs";
// import { HiSparkles } from "react-icons/hi";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import AuthModel from "../components/AuthModel";
// import hrImg from "../assets/HR.png";
// import techImg from "../assets/tech.png";
// import confidenceImg from "../assets/confi.png";
// import creditImg from "../assets/credit.png";
// import evalImg from "../assets/ai-ans.png";
// import resumeImg from "../assets/resume.png";
// import pdfImg from "../assets/pdf.png";
// import analyticsImg from "../assets/history.png";
// import Footer from "../components/Footer";
// function Home() {
//   const { userData } = useSelector((state) => state.user);
//   const [showAuth, setShowAuth] = useState(false);
//   const navigate = useNavigate();
//   return (
//     <div className="min-h-screen bg-[#f3f3f3] flex flex-col">
//       <Navbar />
//       <div className="flex-1 px-6 py-20">
//         <div className="max-w-6xl mx-auto">
//           <div className="flex justify-center mb-6">
//             <div className="bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full flex items-center gap-2">
//               <HiSparkles size={16} className="bg-green-50 text-green-600" />
//               AI Powered Smart Interview Platform
//             </div>
//           </div>
//           <div className="text-center mb-28">
//             <motion.h1
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mx-auto"
//             >
//               Practice Interviews with
//               <span className="relative inline-block">
//                 <span className="bg-green-100 text-green-600 px-5 py-1 rounded-full">
//                   AI Intelligence
//                 </span>
//               </span>
//             </motion.h1>
//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.8 }}
//               className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg"
//             >
//               Role-based mock interviews with smart follow-ups, adaptive
//               difficulty and real-time performance evaluation.
//             </motion.p>

//             <div className="flex flex-wrap justify-center gap-4 mt-10">
//               <motion.button
//                 onClick={() => {
//                   if (!userData) {
//                     setShowAuth(true);
//                     return;
//                   }
//                   navigate("/interview");
//                 }}
//                 whileHover={{ opacity: 0.9, scale: 1.03 }}
//                 whileTap={{ opacity: 1, scale: 0.98 }}
//                 className="bg-black text-white px-10 py-3 rounded-full hover:opacity-90 transition shadow-md"
//               >
//                 Start Interview
//               </motion.button>

//               <motion.button
//                 onClick={() => {
//                   if (!userData) {
//                     setShowAuth(true);
//                     return;
//                   }
//                   navigate("/history");
//                 }}
//                 whileHover={{ opacity: 0.9, scale: 1.03 }}
//                 whileTap={{ opacity: 1, scale: 0.98 }}
//                 className="border border-gray-300 px-10 py-3 rounded-full hover:bg-gray-100 transition"
//               >
//                 View History
//               </motion.button>
//             </div>
//           </div>

//           <div className="flex flex-col md:flex-row justify-center items-center gap-10 mb-28">
//             {[
//               {
//                 icon: <BsRobot size={24} />,
//                 step: "STEP 1",
//                 title: "Role & Experience Selection",
//                 desc: "AI adjusts difficulty based on selected job role.",
//               },
//               {
//                 icon: <BsMic size={24} />,
//                 step: "STEP 2",
//                 title: "Smart Voice Interview",
//                 desc: "Dynamic follow-up questions based on your answers.",
//               },
//               {
//                 icon: <BsClock size={24} />,
//                 step: "STEP 3",
//                 title: "Timer Based Simulation",
//                 desc: "Real interview pressure with time tracking.",
//               },
//             ].map((item, index) =>(
//               <motion.div key={index}
//                initial={{ opacity: 0, y: 60 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6 + index * 0.2 }}
//                   whileHover={{ rotate: 0, scale: 1.06 }}

//                   className={`
//         relative bg-white rounded-3xl border-2 border-green-100 
//         hover:border-green-500 p-10 w-80 max-w-[90%] shadow-md hover:shadow-2xl 
//         transition-all duration-300
//         ${index === 0 ? "rotate-[-4deg]" : ""}
//         ${index === 1 ? "rotate-[3deg] md:-mt-6 shadow-xl" : ""}
//         ${index === 2 ? "rotate-[-3deg]" : ""}
//       `}>
//            <div className='absolute -top-8 left-1/2 -translate-x-1/2 bg-white border-2 border-green-500 text-green-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg'>
//                     {item.icon}</div>

//             <div className='pt-10 text-center'>
//                     <div className='text-xs text-green-600 font-semibold mb-2 tracking-wider'>{item.step}</div>
//                     <h3 className='font-semibold mb-3 text-lg'>{item.title}</h3>
//                     <p className='text-sm text-gray-500 leading-relaxed'>{item.desc}</p>
//                   </div>
//         </motion.div>
//             ))
//             }
//           </div>
//             <div className='mb-32'>
//               <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className='text-4xl font-semibold text-center mb-16'>
//               Advanced AI{" "}
//               <span className="text-green-600">Capabilities</span>

//             </motion.h2>
//             <div className='grid md:grid-cols-2 gap-10'>
//               {
//                 [
//                   {
//                     image: evalImg,
//                     icon: <BsBarChart size={20} />,
//                     title: "AI Answer Evaluation",
//                     desc: "Scores communication, technical accuracy and confidence."
//                   },
//                   {
//                     image: resumeImg,
//                     icon: <BsFileEarmarkText size={20} />,
//                     title: "Resume Based Interview",
//                     desc: "Project-specific questions based on uploaded resume."
//                   },
//                   {
//                     image: pdfImg,
//                     icon: <BsFileEarmarkText size={20} />,
//                     title: "Downloadable PDF Report",
//                     desc: "Detailed strengths, weaknesses and improvement insights."
//                   },
//                   {
//                     image: analyticsImg,
//                     icon: <BsBarChart size={20} />,
//                     title: "History & Analytics",
//                     desc: "Track progress with performance graphs and topic analysis."
//                   }
//                 ].map((item, index) => (
//                   <motion.div key={index}
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     whileHover={{ scale: 1.02 }}
//                     className='bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all'>
//                     <div className='flex flex-col md:flex-row items-center gap-8'>
//                       <div className='w-full md:w-1/2 flex justify-center'>
//                         <img src={item.image} alt={item.title} className='w-full h-auto object-contain max-h-64' />
//                       </div>

//                       <div className='w-full md:w-1/2'>
//                         <div className='bg-green-50 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6'>
//                           {item.icon}
//                         </div>
//                         <h3 className='font-semibold mb-3 text-xl'>{item.title}</h3>
//                         <p className='text-gray-500 text-sm leading-relaxed'>{item.desc}</p>
//                       </div>

//                     </div>


//                   </motion.div>
//                 ))
//               }
//             </div>
//             </div>
            
//              <div className='mb-32'>
//             <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className='text-4xl font-semibold text-center mb-16'>
//               Multiple Interview{" "}
//               <span className="text-green-600">Modes</span>

//             </motion.h2>

//             <div className='grid md:grid-cols-2 gap-10'>
//               {
//                 [
//                   {
//                     img: hrImg,
//                     title: "HR Interview Mode",
//                     desc: "Behavioral and communication based evaluation."
//                   },
//                   {
//                     img: techImg,
//                     title: "Technical Mode",
//                     desc: "Deep technical questioning based on selected role."
//                   },

//                   {
//                     img: confidenceImg,
//                     title: "Confidence Detection",
//                     desc: "Basic tone and voice analysis insights."
//                   },
//                   {
//                     img: creditImg,
//                     title: "Credits System",
//                     desc: "Unlock premium interview sessions easily."
//                   }
//                 ].map((mode, index) => (
//                   <motion.div key={index}
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     whileHover={{ y: -6 }}
//                     className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all">

//                     <div className='flex items-center justify-between gap-6'>
//                       <div className="w-1/2">
//                         <h3 className="font-semibold text-xl mb-3">
//                           {mode.title}
//                         </h3>

//                         <p className="text-gray-500 text-sm leading-relaxed">
//                           {mode.desc}
//                         </p>
//                       </div>

//                       {/* RIGHT IMAGE */}
//                       <div className="w-1/2 flex justify-end">
//                         <img
//                           src={mode.img}
//                           alt={mode.title}
//                           className="w-28 h-28 object-contain"
//                         />
//                       </div>



//                     </div>


//                   </motion.div>
//                 ))
//               }
//             </div>


//           </div>
               

//         </div>
//       </div>
//       {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}

//         <Footer/>
//     </div>
//   )
// }

// export default Home;







// import React from "react";
// import Navbar from "../components/Navbar";
// import { useSelector } from "react-redux";
// import { motion } from "motion/react";
// import {
//   BsRobot,
//   BsMic,
//   BsClock,
//   BsBarChart,
//   BsFileEarmarkText,
// } from "react-icons/bs";
// import { HiSparkles } from "react-icons/hi";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import AuthModel from "../components/AuthModel";
// import hrImg from "../assets/HR.png";
// import techImg from "../assets/tech.png";
// import confidenceImg from "../assets/confi.png";
// import creditImg from "../assets/credit.png";
// import evalImg from "../assets/ai-ans.png";
// import resumeImg from "../assets/resume.png";
// import pdfImg from "../assets/pdf.png";
// import analyticsImg from "../assets/history.png";
// import Footer from "../components/Footer";

// /*
//   Design tokens (shared with Auth.jsx):
//     ink #0E1726 · slate #5B6678 · line #E3E7EE · paper #F5F7FA
//     signal #2457F5 (single accent) · signal-50 #EEF2FF
//   Radius: 10px controls, 16px cards. Shadows only on hover for cards.
// */

// function Home() {
//   const { userData } = useSelector((state) => state.user);
//   const [showAuth, setShowAuth] = useState(false);
//   const navigate = useNavigate();
//   return (
//     <div className="min-h-screen bg-[#F5F7FA] text-[#0E1726] flex flex-col">
//       <Navbar />
//       <div className="flex-1 px-5 sm:px-8">
//         <div className="max-w-6xl mx-auto">
//           {/* Hero */}
//           <section className="pt-16 sm:pt-24 pb-20 sm:pb-28 max-w-3xl">
//             <div className="inline-flex items-center gap-2 bg-[#EEF2FF] text-[#2457F5] text-sm font-medium px-3 py-1.5 rounded-full mb-6">
//               <HiSparkles size={15} />
//               AI-powered interview practice
//             </div>
//             <motion.h1
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.45, ease: "easeOut" }}
//               className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08]"
//             >
//               Practice interviews that push back like the real thing
//             </motion.h1>
//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.6 }}
//               className="text-[#5B6678] mt-6 max-w-xl text-lg leading-relaxed"
//             >
//               Role-based mock interviews with smart follow-ups, adaptive
//               difficulty and real-time performance evaluation.
//             </motion.p>

//             <div className="flex flex-wrap gap-3 mt-9">
//               <motion.button
//                 onClick={() => {
//                   if (!userData) {
//                     setShowAuth(true);
//                     return;
//                   }
//                   navigate("/interview");
//                 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="bg-[#2457F5] text-white font-medium px-7 h-12 rounded-[10px] transition-colors duration-150 hover:bg-[#1B47D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2457F5] focus-visible:ring-offset-2"
//               >
//                 Start interview
//               </motion.button>

//               <motion.button
//                 onClick={() => {
//                   if (!userData) {
//                     setShowAuth(true);
//                     return;
//                   }
//                   navigate("/history");
//                 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="bg-white text-[#0E1726] font-medium px-7 h-12 border border-[#D5DAE3] rounded-[10px] transition-colors duration-150 hover:bg-[#EEF1F6] hover:border-[#B9C1CF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2457F5] focus-visible:ring-offset-2"
//               >
//                 View history
//               </motion.button>
//             </div>
//           </section>

//           {/* How it works: a real sequence, so numbering is meaningful */}
//           <section className="mb-24 sm:mb-32">
//             <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10">
//               How a session works
//             </h2>
//             <div className="grid md:grid-cols-3 gap-x-10 gap-y-10 border-t border-[#E3E7EE]">
//               {[
//                 {
//                   icon: <BsRobot size={20} />,
//                   step: "1",
//                   title: "Role & Experience Selection",
//                   desc: "AI adjusts difficulty based on selected job role.",
//                 },
//                 {
//                   icon: <BsMic size={20} />,
//                   step: "2",
//                   title: "Smart Voice Interview",
//                   desc: "Dynamic follow-up questions based on your answers.",
//                 },
//                 {
//                   icon: <BsClock size={20} />,
//                   step: "3",
//                   title: "Timer Based Simulation",
//                   desc: "Real interview pressure with time tracking.",
//                 },
//               ].map((item, index) => (
//                 <div key={index} className="pt-8">
//                   <div className="flex items-center gap-3 mb-5">
//                     <div className="w-10 h-10 rounded-[10px] bg-white border border-[#E3E7EE] text-[#2457F5] flex items-center justify-center">
//                       {item.icon}
//                     </div>
//                     <span className="text-sm font-medium text-[#5B6678]">Step {item.step}</span>
//                   </div>
//                   <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
//                   <p className="text-[15px] text-[#5B6678] leading-relaxed max-w-xs">{item.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* Capabilities */}
//           <section className="mb-24 sm:mb-32">
//             <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10">
//               What you get after every answer
//             </h2>
//             <div className="grid md:grid-cols-2 gap-6">
//               {[
//                 {
//                   image: evalImg,
//                   icon: <BsBarChart size={18} />,
//                   title: "AI Answer Evaluation",
//                   desc: "Scores communication, technical accuracy and confidence.",
//                 },
//                 {
//                   image: resumeImg,
//                   icon: <BsFileEarmarkText size={18} />,
//                   title: "Resume Based Interview",
//                   desc: "Project-specific questions based on uploaded resume.",
//                 },
//                 {
//                   image: pdfImg,
//                   icon: <BsFileEarmarkText size={18} />,
//                   title: "Downloadable PDF Report",
//                   desc: "Detailed strengths, weaknesses and improvement insights.",
//                 },
//                 {
//                   image: analyticsImg,
//                   icon: <BsBarChart size={18} />,
//                   title: "History & Analytics",
//                   desc: "Track progress with performance graphs and topic analysis.",
//                 },
//               ].map((item, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 16 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4 }}
//                   className="group bg-white border border-[#E3E7EE] rounded-2xl overflow-hidden transition-all duration-200 hover:border-[#C5CCDA] hover:shadow-[0_12px_32px_-14px_rgba(14,23,38,0.2)]"
//                 >
//                   <div className="bg-[#EEF2F8] px-8 pt-8 h-56 flex items-center justify-center">
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       className="max-h-44 w-auto object-contain pb-6"
//                     />
//                   </div>
//                   <div className="p-6 sm:p-7">
//                     <div className="flex items-center gap-3 mb-2">
//                       <span className="text-[#2457F5]">{item.icon}</span>
//                       <h3 className="font-semibold text-lg">{item.title}</h3>
//                     </div>
//                     <p className="text-[15px] text-[#5B6678] leading-relaxed">{item.desc}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </section>

//           {/* Modes */}
//           <section className="mb-24 sm:mb-32">
//             <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10">
//               Choose how you want to practice
//             </h2>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {[
//                 {
//                   img: hrImg,
//                   title: "HR Interview Mode",
//                   desc: "Behavioral and communication based evaluation.",
//                 },
//                 {
//                   img: techImg,
//                   title: "Technical Mode",
//                   desc: "Deep technical questioning based on selected role.",
//                 },
//                 {
//                   img: confidenceImg,
//                   title: "Confidence Detection",
//                   desc: "Basic tone and voice analysis insights.",
//                 },
//                 {
//                   img: creditImg,
//                   title: "Credits System",
//                   desc: "Unlock premium interview sessions easily.",
//                 },
//               ].map((mode, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 16 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4 }}
//                   className="bg-white border border-[#E3E7EE] rounded-2xl p-6 transition-all duration-200 hover:border-[#C5CCDA] hover:shadow-[0_12px_32px_-14px_rgba(14,23,38,0.2)]"
//                 >
//                   <div className="w-14 h-14 rounded-[10px] bg-[#EEF2F8] flex items-center justify-center mb-5">
//                     <img
//                       src={mode.img}
//                       alt={mode.title}
//                       className="w-9 h-9 object-contain"
//                     />
//                   </div>
//                   <h3 className="font-semibold text-base mb-2">{mode.title}</h3>
//                   <p className="text-sm text-[#5B6678] leading-relaxed">{mode.desc}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </section>
//         </div>
//       </div>
//       {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}

//       <Footer />
//     </div>
//   );
// }

// export default Home;








import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import { motion } from "motion/react";
import {
  BsRobot,
  BsMic,
  BsClock,
  BsBarChart,
  BsFileEarmarkText,
} from "react-icons/bs";
import { HiSparkles } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import AuthModel from "../components/AuthModel";
import hrImg from "../assets/HR.png";
import techImg from "../assets/tech.png";
import confidenceImg from "../assets/confi.png";
import creditImg from "../assets/credit.png";
import evalImg from "../assets/ai-ans.png";
import resumeImg from "../assets/resume.png";
import pdfImg from "../assets/pdf.png";
import analyticsImg from "../assets/history.png";
import Footer from "../components/Footer";

function Home() {
  const { userData } = useSelector((state) => state.user);
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Copy & Actions */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                  <HiSparkles size={13} />
                  AI-Powered Interview Practice
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="mt-5 text-3xl font-semibold tracking-tight leading-[1.12] text-slate-900 sm:text-5xl"
                >
                  Practice interviews that push back like the real thing.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 }}
                  className="mt-5 max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg"
                >
                  Role-based mock interviews with smart follow-ups, adaptive
                  difficulty, and real-time performance evaluation.
                </motion.p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <motion.button
                    onClick={() => {
                      if (!userData) {
                        setShowAuth(true);
                        return;
                      }
                      navigate("/interview");
                    }}
                    whileTap={{ scale: 0.99 }}
                    className="inline-flex h-11 items-center justify-center rounded-lg bg-indigo-600 px-6 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 cursor-pointer"
                  >
                    Start interview
                  </motion.button>

                  <motion.button
                    onClick={() => {
                      if (!userData) {
                        setShowAuth(true);
                        return;
                      }
                      navigate("/history");
                    }}
                    whileTap={{ scale: 0.99 }}
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 cursor-pointer"
                  >
                    View history
                  </motion.button>
                </div>

                {/* Subtle Capabilities Strip */}
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-6 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                    Resume-aware questions
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Voice &amp; timer simulation
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    Exportable PDF analytics
                  </span>
                </div>
              </div>

              {/* Right Product Preview Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="lg:col-span-5"
              >
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.1)]">
                  <div className="rounded-lg border border-slate-200/80 bg-white p-5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                          Session Evaluation
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          Frontend Engineer · Technical
                        </p>
                      </div>
                      <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20 tabular-nums">
                        8.6/10
                      </span>
                    </div>

                    <div className="mt-4 space-y-3.5">
                      {[
                        { label: "Confidence", value: 8.5 },
                        { label: "Communication", value: 9.0 },
                        { label: "Correctness", value: 8.3 },
                      ].map((metric, i) => (
                        <div key={i}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-600">
                              {metric.label}
                            </span>
                            <span className="font-semibold text-slate-900 tabular-nums">
                              {metric.value}/10
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-indigo-600"
                              style={{ width: `${metric.value * 10}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-lg border border-slate-200/70 border-l-2 border-l-indigo-500 bg-slate-50/80 px-3.5 py-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        AI Feedback
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Strong architectural clarity. Quantify latency improvements
                        earlier when summarizing project impact.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How a Session Works */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
              Workflow
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              How a session works
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
              Go from setup to a structured performance report in three focused steps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: <BsRobot size={18} />,
                step: "01",
                title: "Role & Experience Selection",
                desc: "AI adjusts difficulty based on selected job role.",
              },
              {
                icon: <BsMic size={18} />,
                step: "02",
                title: "Smart Voice Interview",
                desc: "Dynamic follow-up questions based on your answers.",
              },
              {
                icon: <BsClock size={18} />,
                step: "03",
                title: "Timer Based Simulation",
                desc: "Real interview pressure with time tracking.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-slate-300"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
                    {item.icon}
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500 tabular-nums">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-base font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
              Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              What you get after every answer
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
              Objective scoring, resume-grounded questioning, and historical tracking built into every session.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                image: evalImg,
                icon: <BsBarChart size={16} />,
                title: "AI Answer Evaluation",
                desc: "Scores communication, technical accuracy and confidence.",
              },
              {
                image: resumeImg,
                icon: <BsFileEarmarkText size={16} />,
                title: "Resume Based Interview",
                desc: "Project-specific questions based on uploaded resume.",
              },
              {
                image: pdfImg,
                icon: <BsFileEarmarkText size={16} />,
                title: "Downloadable PDF Report",
                desc: "Detailed strengths, weaknesses and improvement insights.",
              },
              {
                image: analyticsImg,
                icon: <BsBarChart size={16} />,
                title: "History & Analytics",
                desc: "Track progress with performance graphs and topic analysis.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 hover:border-slate-300 hover:shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)]"
              >
                <div className="flex h-52 items-center justify-center border-b border-slate-100 bg-slate-50/80 px-6 py-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-40 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                      {item.icon}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interview Modes */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
              Practice Modes
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Choose how you want to practice
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
              Tailor each session to behavioral rounds, deep technical drills, or tone refinement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                img: hrImg,
                title: "HR Interview Mode",
                desc: "Behavioral and communication based evaluation.",
              },
              {
                img: techImg,
                title: "Technical Mode",
                desc: "Deep technical questioning based on selected role.",
              },
              {
                img: confidenceImg,
                title: "Confidence Detection",
                desc: "Basic tone and voice analysis insights.",
              },
              {
                img: creditImg,
                title: "Credits System",
                desc: "Unlock premium interview sessions easily.",
              },
            ].map((mode, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 hover:border-slate-300 hover:shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50">
                  <img
                    src={mode.img}
                    alt={mode.title}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900 sm:text-[15px]">
                  {mode.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {mode.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-800 bg-slate-900 px-6 py-8 text-white sm:px-10 sm:py-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                Ready to begin
              </span>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Run your next mock interview with structured AI feedback.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Select your target role, speak naturally, and review a full question-by-question breakdown right away.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true);
                    return;
                  }
                  navigate("/interview");
                }}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-colors duration-150 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 cursor-pointer whitespace-nowrap"
              >
                Start interview
              </button>
              <button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true);
                    return;
                  }
                  navigate("/history");
                }}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/25 cursor-pointer whitespace-nowrap"
              >
                View history
              </button>
            </div>
          </div>
        </section>
      </main>

      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}

      <Footer />
    </div>
  );
}

export default Home;










