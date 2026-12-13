
// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import axios from "axios"
// import {serverUrl } from '../App'
// import { FaArrowLeft } from 'react-icons/fa'
// function InterviewHistory() {
//     const [interviews, setInterviews]  = useState([]);
//     const navigate = useNavigate()

//     useEffect(() => {
//         const getMyInterviews = async () => {
//             try {
//                 const result = await axios.get(serverUrl + "/api/interview/get-interview", { withCredentials: true }) 
//                console.log(result.data);
               
//                 setInterviews(result.data)

//             } catch (error) {
//                 console.log(error)
//             }

//         }

//         getMyInterviews()

//     }, [])

//   return (
//     <div className='min-h-screen bg-linear-to-br from-gray-50 to-emerald-50 py-10' >
//       <div className='w-[90vw] lg:w-[70vw] max-w-[90%] mx-auto'>
//        <div className='mb-10 w-full flex items-start gap-4 flex-wrap'>
//        <button
//         onClick={() => navigate("/")}
//         className='mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition'>
//        <FaArrowLeft className='text-gray-600' />
//        </button>
//        <div>
//          <h1 className='text-3xl font-bold flex-nowrap text-gray-800'>
//           Interview History
//       </h1>
//           <p className='text-gray-500 mt-2'>
//           Track your past interviews and performance reports
//       </p>
//        </div>
//        </div>

//        {interviews.length === 0 ? <div className='bg-white p-10 rounded-2xl shadow text-center'>
//           <p className='text-gray-500'>
//           No interviews found. Start your first interview.
//       </p>
//        </div> 
//        :
//         <div className='grid gap-6'>
//         {/* jitne item utne index and utne div ban jaaynege */}
//           {interviews.map((item, index) => (
//           <div key={index} 
//           onClick={()=>navigate(`/report/${item._id}`)}
//           className='bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100'>
//             <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
//               <div>
//                 <h3 className="text-lg font-semibold text-gray-800">
//               {item.role}
//           </h3>

//           <p className="text-gray-500 text-sm mt-1">
//               {item.experience} years • {item.mode} mode
//           </p>

//           <p className="text-xs text-gray-400 mt-2">
//               {new Date(item.createdAt).toLocaleDateString()}
//           </p>
//               </div>

//               <div className='flex items-center gap-6'>
//              {/* SCORE */}
//           <div className="text-right">
//               <p className="text-xl font-bold text-emerald-600">
//                   {item.finalScore || 0}/10
//               </p>
//               <p className="text-xs text-gray-400">
//                   Overall Score
//               </p>
//           </div>

//           {/* STATUS BADGE */}
//           <span
//               className={`px-4 py-1 rounded-full text-xs font-medium ${item.status === "completed"
//                       ? "bg-emerald-100 text-emerald-700"
//                       : "bg-yellow-100 text-yellow-700"
//                   }`}
//           >
//               {item.status}
//           </span>

//               </div>
//             </div>
//           </div>
//           ))
//           }
          
            

//         </div> 
       

// }

//       </div>
//     </div>
//   )
// }

// export default InterviewHistory 



import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import { serverUrl } from '../App'
import { FaArrowLeft } from 'react-icons/fa'

function InterviewHistory() {
    const [interviews, setInterviews] = useState([]);
    const navigate = useNavigate()

    useEffect(() => {
        const getMyInterviews = async () => {
            try {
                const result = await axios.get(serverUrl + "/api/interview/get-interview", { withCredentials: true })
                console.log(result.data);

                setInterviews(result.data)

            } catch (error) {
                console.log(error)
            }

        }

        getMyInterviews()

    }, [])

    // Visual-only score color helper aligned with Step3Report
    const getScoreColorClass = (score) => {
        if (score >= 8) return "text-emerald-600";
        if (score >= 5) return "text-indigo-600";
        return "text-rose-600";
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            {/* Top Sticky Utility Bar */}
            <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3.5">
                        <button
                            onClick={() => navigate("/")}
                            aria-label="Back to home"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer"
                        >
                            <FaArrowLeft className="h-3.5 w-3.5" />
                        </button>

                        <div className="min-w-0">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                                Session Archive
                            </span>
                            <h1 className="truncate text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                                Interview History
                            </h1>
                        </div>
                    </div>

                    <div className="shrink-0 rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums">
                        {interviews.length} {interviews.length === 1 ? "Session" : "Sessions"}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-sm text-slate-500">
                        Track your past interviews and performance reports
                    </p>
                </div>

                {interviews.length === 0 ? (
                    <div className="rounded-xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-400">
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                            </svg>
                        </div>
                        <p className="text-sm font-medium text-slate-900">
                            No interviews found. Start your first interview.
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            Completed sessions and AI evaluations will appear here automatically.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                        {/* Subtle Table Header on Desktop */}
                        <div className="hidden border-b border-slate-100 bg-slate-50/70 px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 md:grid md:grid-cols-12 md:items-center md:gap-4">
                            <div className="col-span-6">Role & Details</div>
                            <div className="col-span-2">Date</div>
                            <div className="col-span-2 text-right">Overall Score</div>
                            <div className="col-span-2 text-right">Status</div>
                        </div>

                        {/* jitne item utne index and utne div ban jaaynege */}
                        <div className="divide-y divide-slate-100">
                            {interviews.map((item, index) => {
                                const score = item.finalScore || 0;
                                const isCompleted = item.status === "completed";

                                return (
                                    <div
                                        key={index}
                                        onClick={() => navigate(`/report/${item._id}`)}
                                        className="group cursor-pointer px-4 py-4 transition-colors duration-150 hover:bg-slate-50/90 sm:px-6 sm:py-5"
                                    >
                                        <div className="flex flex-col gap-4 md:grid md:grid-cols-12 md:items-center md:gap-4">
                                            {/* Role & Experience */}
                                            <div className="min-w-0 md:col-span-6">
                                                <div className="flex items-center gap-2">
                                                    <h3 className="truncate text-sm font-semibold text-slate-900 transition-colors duration-150 group-hover:text-indigo-600 sm:text-[15px]">
                                                        {item.role}
                                                    </h3>
                                                </div>

                                                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                                                        {item.experience} years
                                                    </span>
                                                    <span className="text-slate-300" aria-hidden="true">•</span>
                                                    <span className="capitalize text-slate-600">
                                                        {item.mode} mode
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Date */}
                                            <div className="text-xs font-medium text-slate-500 tabular-nums md:col-span-2">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </div>

                                            {/* Score + Status + Chevron */}
                                            <div className="flex items-center justify-between border-t border-slate-100 pt-3 md:col-span-4 md:grid md:grid-cols-4 md:items-center md:gap-4 md:border-t-0 md:pt-0">
                                                {/* SCORE */}
                                                <div className="md:col-span-2 md:text-right">
                                                    <p className={`text-base font-semibold tabular-nums ${getScoreColorClass(score)}`}>
                                                        {score}
                                                        <span className="text-xs font-normal text-slate-400">/10</span>
                                                    </p>
                                                    <p className="text-[11px] text-slate-400 md:hidden">
                                                        Overall Score
                                                    </p>
                                                </div>

                                                {/* STATUS BADGE + CHEVRON */}
                                                <div className="flex items-center justify-end gap-3 md:col-span-2">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium capitalize ${
                                                            isCompleted
                                                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                                                                : "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20"
                                                        }`}
                                                    >
                                                        <span
                                                            className={`h-1.5 w-1.5 rounded-full ${
                                                                isCompleted ? "bg-emerald-500" : "bg-amber-500"
                                                            }`}
                                                        />
                                                        {item.status}
                                                    </span>

                                                    <svg
                                                        className="hidden h-4 w-4 text-slate-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-slate-500 sm:block"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        aria-hidden="true"
                                                    >
                                                        <polyline points="9 18 15 12 9 6" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default InterviewHistory