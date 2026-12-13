// import React from 'react'
// import {motion} from "motion/react"

// import {
//     FaUserTie,
//     FaBriefcase,
//     FaFileUpload,
//     FaMicrophoneAlt,
//     FaChartLine,
// } from "react-icons/fa";
// import { useState } from 'react';
// import axios from 'axios';
// import { serverUrl } from '../App';
// import { useDispatch, useSelector } from 'react-redux';
// import { setUserdata } from '../redux/userSlice';
// function Step1SetUp({onStart}) {
// const {userData} = useSelector((state) => state.user);
// const dispatch = useDispatch ()
//   const [role, setRole] = useState("");
//     const [experience, setExperience] = useState("");
//     const [mode, setMode] = useState("Technical");
//       const [resumeFile, setResumeFile] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [projects, setProjects] = useState([]);
//     const [skills, setSkills] = useState([]);
//     const [resumeText, setResumeText] = useState("");
//     const [analysisDone, setAnalysisDone] = useState(false);
//     const [analyzing, setAnalyzing] = useState(false);

//     const handleUploadResume = async () => {
//       if (!resumeFile || analyzing) return;
//       setAnalyzing(true)
//       // This code prepares the selected resume file to be sent to your backend in your PrepPilot AI application.
//       // Creates an empty FormData object that can hold data such as text fields and files for an HTTP request. (think as empty conatainer)
//         const formdata = new FormData()
//         formdata.append("resume", resumeFile)
//       try {
//          // this line sends the resume file from your React frontend to your backend using Axios
//          // When you send the resume to the backend, the backend processes it and can return some result to the frontend and i store that result.
//          // await waits for that response.
//           //  result stores the response.
//           // result.data contains the data returned by the backend.
//             const result = await axios.post(serverUrl + "/api/interview/resume", formdata, { withCredentials: true })

//             console.log(result.data)
//              setRole(result.data.role || "");
//             setExperience(result.data.experience || "");
//             setProjects(result.data.projects || []);
//             setSkills(result.data.skills || []);
//             setResumeText(result.data.resumeText || "");
//             setAnalysisDone(true);
//             setAnalyzing(false);
            
//       } catch (error) {
//          console.log(error)
//             setAnalyzing(false);
//       }
//     }

//     const handleStart = async () => {
//       setLoading(true)
//       try {
//     const result = await axios.post(serverUrl + "/api/interview/generate-questions" , {role, experience, mode , resumeText, projects, skills } , {withCredentials:true}) 
//       console.log(result.data)
//       if(userData){
//       dispatch(setUserdata({...userData , credits:result.data.creditsLeft}))
//       }
//       setLoading(false)
//       // calling onStart function
//          onStart(result.data)
//       } catch (error) {
//         console.log(error)
//             setLoading(false)
         
//       }
//     }
//   return (
//     <motion.div 
//        initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.6 }}
//      className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4'>

//       <div className='w-full max-w-6xl bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden'>
        
//         <motion.div 
//         initial={{ x: -80, opacity: 0 }}
//                     animate={{ x: 0, opacity: 1 }}
//                     transition={{ duration: 0.7 }}
//                     className='relative bg-gradient-to-br from-green-50 to-green-100 p-12 flex flex-col justify-center'>
//            <h2 className="text-4xl font-bold text-gray-800 mb-6">
//                         Start Your AI Interview
//                     </h2>

//                     <p className="text-gray-600 mb-10">
//                         Practice real interview scenarios powered by AI.
//                         Improve communication, technical skills, and confidence.
//                     </p>
//                     <div className='space-y-5'>
//                       {
//                 [
//                   {
//                       icon: <FaUserTie className="text-green-600 text-xl" />,
//                       text: "Choose Role & Experience",
//                   },
//                   {
//                       icon: <FaMicrophoneAlt className="text-green-600 text-xl" />,
//                       text: "Smart Voice Interview",
//                   },
//                   { 
//                       icon: <FaChartLine className="text-green-600 text-xl" />,
//                       text: "Performance Analytics",
//                   },
//               ].map((item, index) => (
//                <motion.div key={index}
//               initial={{ y: 30, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.3 + index * 0.15 }}
//               whileHover={{ scale: 1.03 }}
//               className='flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm cursor-pointer'>
//               {item.icon}
//               <span className='text-gray-700 font-medium'>{item.text}</span>

//           </motion.div> 
//               ))        
//         }
//       </div>
//         </motion.div>

//          <motion.div
//          initial={{ x: 80, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.7 }}
//           className="p-12 bg-white">

//           <h2 className='text-3xl font-bold text-gray-800 mb-8'>
//               Interview SetUp
//           </h2>
         
//          <div className='space-y-6'>
//          <div className='relative'>
//           <FaUserTie className='absolute top-4 left-4 text-gray-400' />
//         <input type='text' placeholder='Enter role'
//           className='w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition'
//             //onChange →  react evnet handler captures the user's changes and updates the state.
//           // e.target.value — the current text entered in that input.
//           // setRole(...) — updates the role state.
//          // value={role} → This sets the input field's current value
//           onChange={(e) => setRole(e.target.value)} value={role} />
//          </div>

//           <div className='relative'>
//           <FaBriefcase className='absolute top-4 left-4 text-gray-400' />
//         <input type='text' placeholder='Experience (e.g. 2 years)'
//           className='w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition'
//           onChange={(e) => setExperience(e.target.value)} value={experience} />

          
//          </div>
//            <select value={mode}
//           onChange={(e) => setMode(e.target.value)}
//           className='w-full py-3 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition'>

//           <option value="Technical">Technical Interview</option>
//           <option value="HR">HR Interview</option>

//       </select>

//       {!analysisDone && (
//         <motion.div 
//         whileHover={{ scale: 1.02 }}
//         onClick={() => document.getElementById("resumeUpload").click()}
//          className='border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition'>
//         <FaFileUpload className='text-4xl mx-auto text-green-600 mb-3' />
//         <input type="file"
//         accept="application/pdf"
//         id="resumeUpload"
//         className='hidden'
//         onChange={(e) => setResumeFile(e.target.files[0])} />

//     <p className='text-gray-600 font-medium'>
//         {resumeFile ? resumeFile.name : "Click to upload resume (Optional)"}
//     </p>

//     {resumeFile && (
//     <motion.button
//         whileHover={{ scale: 1.04 }}
//          onClick={(e) => {
//           e.stopPropagation();
//         handleUploadResume()
//     }}
//        className='mt-4 bg-gray-900 text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition'>
//         {analyzing ? "Analyzing..." : "Analyze Resume"}
//         </motion.button>)}
//         </motion.div>
//       )}
         
//          {analysisDone && (
//          <motion.div 
//          initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className='bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-4'>
//        <h3 className='text-lg font-semibold text-gray-800'>
//           Resume Analysis Result</h3>

//     {projects.length > 0 && (
//   <div>
//       <p className='font-medium text-gray-700 mb-1'>
//           Projects:</p>

//       <ul className='list-disc list-inside text-gray-600 space-y-1'>
//         {projects.map((p, i) => (
//             <li key={i}>{p}</li>
//              ))}
//     </ul>
//           </div>
//       )}

//     {skills.length > 0 && (
//       <div>
//     <p className='font-medium text-gray-700 mb-1'>
//         Skills:</p>

//     <div className='flex flex-wrap gap-2'>
//     {skills.map((s, i) => (
//         <span key={i} className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm'>{s}</span>
//         ))}
//     </div>
//       </div>
//   )}
//          </motion.div>
//          )}

            
//             <motion.button  
//              onClick={handleStart}
//             //  This code is used to disable a button based on three conditions.
//              disabled={!role || !experience || loading}
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.95 }}
//             className='w-full disabled:bg-gray-600 bg-green-600 hover:bg-green-700 text-white py-3 rounded-full text-lg font-semibold transition duration-300 shadow-md'>
//             {loading ? "Starting...":"Start Interview"}
//             </motion.button>

//          </div>
          
//         </motion.div>

//       </div>
     
//     </motion.div>
//   )
// }

// export default Step1SetUp 


// React needs to identify which items were removed, added, or changed.
// With unique keys, React can identify each item reliably and update the DOM efficiently.
// Without keys, React has less information to match old and new list items. This can lead to inefficient updates or incorrect UI behavior in certain cases, especially with components that maintain their own state.
// Remember
// If you don't use key in React lists, your application will still run, but React will show a warning in the console.











import React, { useState } from 'react'
import { motion } from "motion/react"
import {
    FaUserTie,
    FaBriefcase,
    FaFileUpload,
    FaMicrophoneAlt,
    FaChartLine,
} from "react-icons/fa";
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserdata } from '../redux/userSlice';

function Step1SetUp({ onStart }) {
    const { userData } = useSelector((state) => state.user);
    const dispatch = useDispatch()
    const [role, setRole] = useState("");
    const [experience, setExperience] = useState("");
    const [mode, setMode] = useState("Technical");
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState([]);
    const [skills, setSkills] = useState([]);
    const [resumeText, setResumeText] = useState("");
    const [analysisDone, setAnalysisDone] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    const handleUploadResume = async () => {
        if (!resumeFile || analyzing) return;
        setAnalyzing(true)
        // This code prepares the selected resume file to be sent to your backend in your PrepPilot AI application.
        // Creates an empty FormData object that can hold data such as text fields and files for an HTTP request. (think as empty conatainer)
        const formdata = new FormData()
        formdata.append("resume", resumeFile)
        try {
            // this line sends the resume file from your React frontend to your backend using Axios
            // When you send the resume to the backend, the backend processes it and can return some result to the frontend and i store that result.
            // await waits for that response.
            //  result stores the response.
            // result.data contains the data returned by the backend.
            const result = await axios.post(serverUrl + "/api/interview/resume", formdata, { withCredentials: true })

            console.log(result.data)
            setRole(result.data.role || "");
            setExperience(result.data.experience || "");
            setProjects(result.data.projects || []);
            setSkills(result.data.skills || []);
            setResumeText(result.data.resumeText || "");
            setAnalysisDone(true);
            setAnalyzing(false);

        } catch (error) {
            console.log(error)
            setAnalyzing(false);
        }
    }

    const handleStart = async () => {
        setLoading(true)
        try {
            const result = await axios.post(serverUrl + "/api/interview/generate-questions", { role, experience, mode, resumeText, projects, skills }, { withCredentials: true })
            console.log(result.data)
            if (userData) {
                dispatch(setUserdata({ ...userData, credits: result.data.creditsLeft }))
            }
            setLoading(false)
            // calling onStart function
            onStart(result.data)
        } catch (error) {
            console.log(error)
            setLoading(false)

        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8"
        >
            <div className="grid w-full max-w-5xl overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)] md:grid-cols-[0.88fr_1.12fr]">
                {/* Left Overview Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col justify-between border-b border-slate-800 bg-slate-900 p-7 text-white sm:p-9 md:border-b-0 md:border-r md:p-10"
                >
                    <div>
                        <span className="inline-flex items-center rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-300 ring-1 ring-inset ring-white/10">
                            Step 1 of 3 · Configuration
                        </span>

                        <h2 className="mt-5 text-2xl font-semibold tracking-tight leading-tight text-white sm:text-3xl">
                            Start your AI interview
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                            Practice real interview scenarios powered by AI.
                            Improve communication, technical skills, and confidence.
                        </p>

                        <div className="mt-8 hidden space-y-3 border-t border-white/10 pt-7 md:block">
                            {[
                                {
                                    icon: <FaUserTie className="h-4 w-4 text-indigo-400" />,
                                    title: "Choose Role & Experience",
                                    sub: "Tailored question difficulty",
                                },
                                {
                                    icon: <FaMicrophoneAlt className="h-4 w-4 text-indigo-400" />,
                                    title: "Smart Voice Interview",
                                    sub: "Natural spoken responses",
                                },
                                {
                                    icon: <FaChartLine className="h-4 w-4 text-indigo-400" />,
                                    title: "Performance Analytics",
                                    sub: "Detailed scores & PDF report",
                                },
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.25, delay: 0.1 + index * 0.06 }}
                                    className="flex items-center gap-3.5 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3"
                                >
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-indigo-500/15 ring-1 ring-inset ring-indigo-400/20">
                                        {item.icon}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-100">
                                            {item.title}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            {item.sub}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <p className="mt-8 hidden text-xs text-slate-500 md:block">
                        Upload a PDF resume to automatically extract your role, experience, projects, and skills.
                    </p>
                </motion.div>

                {/* Right Setup Form Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 }}
                    className="bg-white p-7 sm:p-9 md:p-10"
                >
                    <div className="mb-7">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                            Session Details
                        </span>
                        <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                            Interview setup
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Configure your target position or pre-fill from your resume.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {/* Role Input */}
                        <div>
                            <label
                                htmlFor="interview-role"
                                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
                            >
                                Target Role
                            </label>
                            <div className="relative">
                                <FaUserTie className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                <input
                                    id="interview-role"
                                    type="text"
                                    placeholder="Role (e.g. Frontend developer)"
                                    aria-label="Role"
                                    className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-150 hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                    // onChange → react event handler captures the user's changes and updates the state.
                                    // e.target.value — the current text entered in that input.
                                    // setRole(...) — updates the role state.
                                    // value={role} → This sets the input field's current value
                                    onChange={(e) => setRole(e.target.value)}
                                    value={role}
                                />
                            </div>
                        </div>

                        {/* Experience & Mode Grid */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="interview-experience"
                                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
                                >
                                    Experience
                                </label>
                                <div className="relative">
                                    <FaBriefcase className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                    <input
                                        id="interview-experience"
                                        type="text"
                                        placeholder="Experience (e.g. 2 years)"
                                        aria-label="Experience"
                                        className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-150 hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                        onChange={(e) => setExperience(e.target.value)}
                                        value={experience}
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="interview-mode"
                                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
                                >
                                    Interview Mode
                                </label>
                                <select
                                    id="interview-mode"
                                    value={mode}
                                    aria-label="Interview type"
                                    onChange={(e) => setMode(e.target.value)}
                                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-150 hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                                >
                                    <option value="Technical">Technical Interview</option>
                                    <option value="HR">HR Interview</option>
                                </select>
                            </div>
                        </div>

                        {/* Resume Upload Dropzone */}
                        {!analysisDone && (
                            <div>
                                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Resume <span className="font-normal normal-case text-slate-400">(Optional)</span>
                                </span>
                                <motion.div
                                    onClick={() => document.getElementById("resumeUpload").click()}
                                    className="group cursor-pointer rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-6 text-center transition-colors duration-150 hover:border-indigo-400 hover:bg-indigo-50/40"
                                >
                                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-indigo-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors group-hover:border-indigo-200">
                                        <FaFileUpload className="h-4 w-4" />
                                    </div>
                                    <input
                                        type="file"
                                        accept="application/pdf"
                                        id="resumeUpload"
                                        className="hidden"
                                        onChange={(e) => setResumeFile(e.target.files[0])}
                                    />

                                    <p className="truncate text-sm font-medium text-slate-700">
                                        {resumeFile ? resumeFile.name : "Click to upload your resume"}
                                    </p>
                                    {!resumeFile && (
                                        <p className="mt-1 text-xs text-slate-400">
                                            PDF format · Extracts projects &amp; skills automatically
                                        </p>
                                    )}

                                    {resumeFile && (
                                        <motion.button
                                            whileTap={{ scale: 0.99 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleUploadResume()
                                            }}
                                            className="mt-4 inline-flex h-9 items-center justify-center rounded-lg bg-slate-900 px-4 text-xs font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors duration-150 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer"
                                        >
                                            {analyzing ? "Analyzing..." : "Analyze Resume"}
                                        </motion.button>
                                    )}
                                </motion.div>
                            </div>
                        )}

                        {/* Resume Analysis Result */}
                        {analysisDone && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                                className="space-y-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5"
                            >
                                <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                                        Resume Analysis
                                    </h3>
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                        Extracted
                                    </span>
                                </div>

                                {projects.length > 0 && (
                                    <div>
                                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Projects
                                        </p>
                                        <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-slate-600">
                                            {projects.map((p, i) => (
                                                <li key={i}>{p}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {skills.length > 0 && (
                                    <div>
                                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Skills
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {skills.map((s, i) => (
                                                <span
                                                    key={i}
                                                    className="inline-flex items-center rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {/* Start Action */}
                        <motion.button
                            onClick={handleStart}
                            // This code is used to disable a button based on three conditions.
                            disabled={!role || !experience || loading}
                            whileTap={{ scale: 0.99 }}
                            className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-lg bg-indigo-600 px-5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:border disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none cursor-pointer"
                        >
                            {loading ? "Starting..." : "Start Interview"}
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default Step1SetUp