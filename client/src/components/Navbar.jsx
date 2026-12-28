import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from "motion/react"
import { BsRobot, BsCoin } from "react-icons/bs";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAstronaut } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { setUserdata } from '../redux/userSlice';
import AuthModel from './AuthModel';

function Navbar() {
const { userData } = useSelector((state) => state.user)
// in React, useState is used to store data and automatically update the UI when that data changes.
const [showCreditPopup, setShowCreditPopup] = useState(false)
const [showUserPopup, setShowUserPopup] = useState(false)
// const navigate = useNavigate() is used in React to navigate from one page to another programmatically, without manually entering a URL or reloading the entire page.
const navigate = useNavigate()
const dispatch = useDispatch()
const [showAuth, setShowAuth] = useState(false);

const handleLogout = async () => {
try {
await axios.get(serverUrl + "/api/auth/logout", { withCredentials: true })
dispatch(setUserdata(null))
setShowCreditPopup(false)
setShowUserPopup(false)
navigate("/")

} catch (error) {
console.log(error)
}
}

return (
<>
{/* Solid background (no backdrop-blur) so fixed overlays are never trapped inside the navbar */}
<header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white">
<motion.div
initial={{ opacity: 0, y: -6 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.2 }}
className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
>
{/* Brand */}
<div className="flex items-center gap-2.5 cursor-pointer select-none">
<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)]">
<BsRobot size={15} />
</div>
<h1 className="hidden text-[15px] font-semibold tracking-tight text-slate-900 md:block">
PrepPilot<span className="text-indigo-600">.AI</span>
</h1>
</div>

{/* Right Actions */}
<div className="relative flex items-center gap-2.5">
{/* Credits Dropdown Trigger */}
<div className="relative">
<button
onClick={() => {
if (!userData) {
setShowAuth(true)
return;
}
setShowCreditPopup(!showCreditPopup);
setShowUserPopup(false)
}}
className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer tabular-nums"
>
<BsCoin size={15} className="text-indigo-600" />
<span>{userData?.credits || 0}</span>
<span className="hidden text-xs font-normal text-slate-400 sm:inline">
credits
</span>
</button>

{showCreditPopup && (
<div className="absolute right-0 z-50 mt-2.5 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.14)]">
<div className="mb-2 flex items-center justify-between">
<span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
Credit Balance
</span>
<span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 tabular-nums">
{userData?.credits || 0} left
</span>
</div>
<p className="mb-4 text-sm leading-relaxed text-slate-500">
Need more credits to continue interviews?
</p>
<button
onClick={() => navigate("/pricing")}
className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 cursor-pointer"
>
Buy more credits
</button>
</div>
)}
</div>

{/* User Profile Dropdown Trigger */}
<div className="relative">
<button
onClick={() => {
if (!userData) {
setShowAuth(true)
return;
}
setShowUserPopup(!showUserPopup);
setShowCreditPopup(false)
}}
className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors duration-150 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 cursor-pointer"
>
{userData?.name ? userData.name.slice(0, 1).toUpperCase() : <FaUserAstronaut size={14} />}
</button>

{showUserPopup && (
<div className="absolute right-0 z-50 mt-2.5 w-56 rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.14)]">
<div className="mb-1 border-b border-slate-100 px-3 py-2">
<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
Signed in as
</p>
<p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
{userData?.name}
</p>
</div>

<button
onClick={() => navigate("/history")}
className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
>
Interview history
</button>
<button
onClick={handleLogout}
className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors duration-150 hover:bg-rose-50 cursor-pointer"
>
<HiOutlineLogout size={15} />
Log out
</button>
</div>
)}
</div>
</div>
</motion.div>
</header>

{/* This is conditional rendering.
- showAuth === true → Render AuthModel.
- showAuth === false → Don't render AuthModel. */}
{showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
</>
)
}

export default Navbar


