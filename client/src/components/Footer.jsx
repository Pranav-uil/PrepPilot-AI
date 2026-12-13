// import React from 'react'
// import { BsRobot } from 'react-icons/bs'

// function Footer() {
//   return (
//     <div className='bg-[#f3f3f3] flex justify-center px-4 pb-10 py-4 pt-10'>
//       <div className='w-full max-w-6xl bg-white rounded-[24px] shadow-sm border border-gray-200 py-8 px-3 text-center'>
//         <div className='flex justify-center items-center gap-3 mb-3'>
//             <div className='bg-black text-white p-2 rounded-lg'><BsRobot size={16}/></div>
//             <h2 className='font-semibold'>PrepPilot.AI</h2>
//         </div>
//         <p className='text-gray-500 text-sm max-w-xl mx-auto'>
//   AI-powered interview preparation platform designed to improve
//           communication skills, technical depth and professional confidence.
//         </p>


//       </div>
//     </div>
//   )
// }

// export default Footer



import React from 'react'
import { BsRobot } from 'react-icons/bs'

function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          {/* Brand & Tagline */}
          <div className="max-w-lg">
            <div className="flex items-center gap-2.5 select-none">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)]">
                <BsRobot size={15} />
              </div>
              <h2 className="text-[15px] font-semibold tracking-tight text-slate-900">
                PrepPilot<span className="text-indigo-600">.AI</span>
              </h2>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              AI-powered interview preparation platform designed to improve
              communication skills, technical depth and professional confidence.
            </p>
          </div>

          {/* Subtle Metadata */}
          <div className="flex shrink-0 flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              AI Interview Studio
            </span>
            <p className="mt-1.5 tabular-nums">
              &copy; {new Date().getFullYear()} PrepPilot.AI
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer