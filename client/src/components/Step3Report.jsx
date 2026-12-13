// import React from 'react'
// import { FaArrowLeft } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';
// import { motion } from "motion/react"
// import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
// import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
// // jsPDF is a JavaScript library used to create PDF documents programmatically.
// // jsPDF = Creates PDF documents.
// import jsPDF from "jspdf"
// //jspdf-autotable is a plugin for jsPDF that helps you create tables inside PDFs automatically.
// import autoTable from "jspdf-autotable"

// function Step3Report({report}) {
//     if (!report) { 
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-gray-500 text-lg">Loading Report...</p>
//       </div>
//     );
//   }
//    const navigate = useNavigate()
//     const {
//     finalScore = 0,
//     confidence = 0,
//     communication = 0,
//     correctness = 0,
//     questionWiseScore = [],
//   } = report;
// //  Yes. questionScoreData is an array of objects, not a single object.
//     const questionScoreData = questionWiseScore.map((score, index) => ({
//     name: `Q${index + 1}`,
//     score: score.score || 0
//   }))

//   const skills = [
//     { label: "Confidence", value: confidence },
//     { label: "Communication", value: communication },
//     { label: "Correctness", value: correctness },
//   ];

//   let performanceText = "";
//   let shortTagline = "";

//   if (finalScore >= 8) {
//     performanceText = "Ready for job opportunities.";
//     shortTagline = "Excellent clarity and structured responses.";
//   } else if (finalScore >= 5) {
//     performanceText = "Needs minor improvement before interviews.";
//     shortTagline = "Good foundation, refine articulation.";
//   } else {
//     performanceText = "Significant improvement required.";
//     shortTagline = "Work on clarity and confidence.";
//   }

//     const score = finalScore;
//   const percentage = (score / 10) * 100;



// // download pdf 
// // This downloadPDF function is used to generate and download an AI Interview Performance Report in PDF format.
// const downloadPDF = () => {
//   // new jsPDF(): Creates a new PDF document. Simple: We are creating a blank A4 PDF page.
//   const doc = new jsPDF("p", "mm", "a4");

//   const pageWidth = doc.internal.pageSize.getWidth();
//   const margin = 20;
//   const contentWidth = pageWidth - margin * 2;
// // This variable tracks the vertical position where the next content will be placed
//   let currentY = 25;

//   // ================= TITLE =================
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(20);
//   doc.setTextColor(34, 197, 94);

//   // doc.text(text, x, y) means write text at the given X and Y coordinates.
//   // pageWidth / 2 - Places text at horizontal centre
//   doc.text("AI Interview Performance Report", pageWidth / 2, currentY, {
//     align: "center",
//   });

//   //  // currentY += 5: Moves the writing position down by 5 mm.
//   currentY += 5;

//   // underline
//   doc.setDrawColor(34, 197, 94);
//   // doc.line(x1, y1, x2, y2): Draws a line from starting point to ending point.
//   doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

 
//   currentY += 15;

//   // ================= FINAL SCORE BOX =================
//   doc.setFillColor(240, 253, 244);
//   // roundedRect() is used to draw a rectangle with rounded corners in a PDF using jsPDF.
//   // roundedRect(x, y, width, height, radiusX, radiusY, style)
//   // "F" - Fill the box with colour
//   // 4, 4	 -  Rounded corners
//   doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");

//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0);
//   doc.text(
//     `Final Score: ${finalScore}/10`,
//     pageWidth / 2,
//     currentY + 12,
//     { align: "center" }
//   );

//   // Moves the next section down by 30 mm.
//   currentY += 30;

//   // ================= SKILLS BOX =================
//   // Creates another light-grey box.
//   doc.setFillColor(249, 250, 251);
//   //  roundedRect(x, y, width, height, radiusX, radiusY, style)
//   doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");

//   doc.setFontSize(12);
// // Here, margin + 10 means the text starts 10 mm inside the box from the left.
//   doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
//   doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
//   doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);

//   currentY += 45;

//   // ================= ADVICE =================
//   let advice = "";

//   if (finalScore >= 8) {
//     advice =
//       "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
//   } else if (finalScore >= 5) {
//     advice =
//       "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples.";
//   } else {
//     advice =
//       "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
//   }

//   doc.setFillColor(255, 255, 255);
//   doc.setDrawColor(220);
//   doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

//   doc.setFont("helvetica", "bold");
//   doc.text("Professional Advice", margin + 10, currentY + 10);

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(11);
// // splitTextToSize() automatically breaks long text into multiple lines according to the available width.
//   const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
//   // Prints those lines inside the advice box.
//   doc.text(splitAdvice, margin + 10, currentY + 20);

//   currentY += 50;

//   // ================= QUESTION TABLE =================
//   // Here you are using the jspdf-autotable library. It automatically creates a table inside your PDF.
//   // doc: The PDF document where the table will be created.
//   autoTable(doc, {
//   startY: currentY,
//   margin: { left: margin, right: margin },
//   // These are the table column headings.
//   head: [["#", "Question", "Score", "Feedback"]],
//   body: questionWiseScore.map((q, i) => [
//     `${i + 1}`,
//     q.question,
//     `${q.score}/10`,
//     q.feedback,
//   ]),
//   styles: {
//     fontSize: 9,
//     // cellPadding: 5: Space inside each cell.
//     // valign: "top": Text starts from the top of the cell.
//     cellPadding: 5,
//     valign: "top",
//   },
//   // Styles the heading row:
// // - Green background.
// // - White text.
// // - Centre alignment.
//   headStyles: {
//     fillColor: [34, 197, 94],
//     textColor: 255,
//     halign: "center",
//   },
//   columnStyles: {
//     0: { cellWidth: 10, halign: "center" }, // index
//     1: { cellWidth: 55 }, // question
//     2: { cellWidth: 20, halign: "center" }, // score
//     3: { cellWidth: "auto" }, // feedback  auto means remainign space 
//   },
//   // Gives alternate table rows a light-grey background.
//   alternateRowStyles: {
//     fillColor: [249, 250, 251],
//   },
// });


//   doc.save("AI_Interview_Report.pdf");
// };

//   return ( 
//     <div className='min-h-screen bg-linear-to-br from-gray-50 to-green-50 px-4 sm:px-6 lg:px-10 py-8'>
//      <div className='mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
//         <div className='md:mb-10 w-full flex items-start gap-4 flex-wrap'>
//       <button
//         onClick={() => navigate("/history")}
//         className='mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition'><FaArrowLeft className='text-gray-600' /></button>

//       <div>
//         <h1 className='text-3xl font-bold flex-nowrap text-gray-800'>
//           Interview Analytics Dashboard
//         </h1>
//         <p className='text-gray-500 mt-2'>
//           AI-powered performance insights
//         </p>

//       </div>
//     </div>

//     <button onClick={downloadPDF} className='bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl shadow-md transition-all duration-300 font-semibold text-sm sm:text-base text-nowrap'>Download PDF</button>
//      </div>

//      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'>
//      <div className='space-y-6'>
//       <motion.div initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 text-center">
//                <h3 className="text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base">
//               Overall Performance
//             </h3>
// <div className='relative w-20 h-20 sm:w-25 sm:h-25 mx-auto'>
//       <CircularProgressbar
//         value={percentage}
//         text={`${score}/10`}
//         styles={buildStyles({
//           textSize: "18px",
//           pathColor: "#10b981",
//           textColor: "#ef4444",
//           trailColor: "#e5e7eb",
//         })}
//       />
//     </div>

//     <p className="text-gray-400 mt-3 text-xs sm:text-sm">
//     Out of 10
//   </p>

//   <div className="mt-4">
//     <p className="font-semibold text-gray-800 text-sm sm:text-base">
//       {performanceText}
//     </p>
//     <p className="text-gray-500 text-xs sm:text-sm mt-1">
//       {shortTagline}
//     </p>
//   </div>
//       </motion.div>

//       <motion.div
//        initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className='bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8'>
//        <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-6">
//               Skill Evaluation
//             </h3>

//             <div className='space-y-5'>
//              {
//                 skills.map((s, i) => (
//           <div key={i}>
//             <div className='flex justify-between mb-2 text-sm sm:text-base'>

//               <span>{s.label}</span>
//               <span className='font-semibold text-green-600'>{s.value}</span>
//             </div>

//             <div className='bg-gray-200 h-2 sm:h-3 rounded-full'>
//               <div className='bg-green-500 h-full rounded-full'
//                 style={{ width: `${s.value * 10}%` }}>

//                 </div>

//             </div>


//           </div>
//                 ))
//               }
//             </div>
//       </motion.div>
//      </div>

//      <div className='lg:col-span-2 space-y-6'>
//    <motion.div 
//    initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className='bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8'>
//          <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-4 sm:mb-6">
//         Performance Trend
//       </h3>

//       <div className='h-64 sm:h-72'>
//         <ResponsiveContainer width="100%" height="100%">
//           {/* data={questionScoreData} → Provides the data that the chart will display. */}
//         <AreaChart data={questionScoreData}>
//          <CartesianGrid strokeDasharray="3 3" />
//          <XAxis dataKey="name" />
//           <YAxis domain={[0, 10]} />
//           {/* Displays information when the user hovers over a point in the chart. */}
//            <Tooltip />
//              <Area type="monotone"
//                     dataKey="score"
//                     stroke="#22c55e"
//                     fill="#bbf7d0"
//                     strokeWidth={3} />
//         </AreaChart>
//         </ResponsiveContainer>
//       </div>

//    </motion.div>

//    <motion.div
//    initial={{ opacity: 0 }}
//     animate={{ opacity: 1 }}
//     className='bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8'>
//      <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-6">
//       Question Breakdown
//     </h3>
//     <div className='space-y-6'>
//      {
//       questionWiseScore.map((q,i) => (
//         <div key = {i} className='bg-gray-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200'>
//           <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4'>
//            <div >
//             <p className="text-xs text-gray-400">
//             Question {i + 1}
//           </p>

//           <p className="font-semibold text-gray-800 text-sm sm:text-base leading-relaxed">
//             {q.question || "Question not available"}
//           </p>
//            </div>

//              <div className='bg-green-100 text-green-600 px-3 py-1 rounded-full font-bold text-xs sm:text-sm w-fit'>
//               {q.score ?? 0}/10
//              </div>
//           </div>

//           <div className='bg-green-50 border border-green-200 p-4 rounded-lg'>
//           <p className='text-xs text-green-600 font-semibold mb-1'>
//           AI Feedback
//         </p>
//         <p className='text-sm text-gray-700 leading-relaxed'>

//           {q.feedback && q.feedback.trim() !== ""
//             ? q.feedback
//             : "No feedback available for this question."}
//         </p>
//           </div>
//           </div>
//       ))
//      }
//     </div>
//    </motion.div>
//      </div>

//      </div>
//     </div>
//   )
// }

// export default Step3Report












import React from 'react'
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from "motion/react"
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
// jsPDF is a JavaScript library used to create PDF documents programmatically.
// jsPDF = Creates PDF documents.
import jsPDF from "jspdf"
// jspdf-autotable is a plugin for jsPDF that helps you create tables inside PDFs automatically.
import autoTable from "jspdf-autotable"

function Step3Report({ report }) {
  const navigate = useNavigate()

  if (!report) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-600 animate-pulse" />
          <p className="text-sm font-medium text-slate-600">Loading Report...</p>
        </div>
      </div>
    );
  }

  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
  } = report;

  // Yes. questionScoreData is an array of objects, not a single object.
  const questionScoreData = questionWiseScore.map((score, index) => ({
    name: `Q${index + 1}`,
    score: score.score || 0
  }))

  const skills = [
    { label: "Confidence", value: confidence },
    { label: "Communication", value: communication },
    { label: "Correctness", value: correctness },
  ];

  let performanceText = "";
  let shortTagline = "";

  if (finalScore >= 8) {
    performanceText = "Ready for job opportunities.";
    shortTagline = "Excellent clarity and structured responses.";
  } else if (finalScore >= 5) {
    performanceText = "Needs minor improvement before interviews.";
    shortTagline = "Good foundation, refine articulation.";
  } else {
    performanceText = "Significant improvement required.";
    shortTagline = "Work on clarity and confidence.";
  }

  const score = finalScore;
  const percentage = (score / 10) * 100;

  // Visual-only styling helpers mapped from existing numeric scores
  const getScoreBadgeClass = (value) => {
    if (value >= 8) return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20";
    if (value >= 5) return "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20";
    return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20";
  };

  const getScoreTierLabel = (value) => {
    if (value >= 8) return "Strong";
    if (value >= 5) return "Developing";
    return "Needs Focus";
  };

  const ringColor = finalScore >= 8 ? "#059669" : finalScore >= 5 ? "#4f46e5" : "#e11d48";

  // download pdf
  // This downloadPDF function is used to generate and download an AI Interview Performance Report in PDF format.
  const downloadPDF = () => {
    // new jsPDF(): Creates a new PDF document. Simple: We are creating a blank A4 PDF page.
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    // This variable tracks the vertical position where the next content will be placed
    let currentY = 25;

    // ================= TITLE =================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(79, 70, 229);

    // doc.text(text, x, y) means write text at the given X and Y coordinates.
    // pageWidth / 2 - Places text at horizontal centre
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, {
      align: "center",
    });

    // currentY += 5: Moves the writing position down by 5 mm.
    currentY += 5;

    // underline
    doc.setDrawColor(79, 70, 229);
    // doc.line(x1, y1, x2, y2): Draws a line from starting point to ending point.
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

    currentY += 15;

    // ================= FINAL SCORE BOX =================
    doc.setFillColor(238, 242, 255);
    // roundedRect() is used to draw a rectangle with rounded corners in a PDF using jsPDF.
    // roundedRect(x, y, width, height, radiusX, radiusY, style)
    // "F" - Fill the box with colour
    // 4, 4 - Rounded corners
    doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(
      `Final Score: ${finalScore}/10`,
      pageWidth / 2,
      currentY + 12,
      { align: "center" }
    );

    // Moves the next section down by 30 mm.
    currentY += 30;

    // ================= SKILLS BOX =================
    // Creates another light-slate box.
    doc.setFillColor(248, 250, 252);
    // roundedRect(x, y, width, height, radiusX, radiusY, style)
    doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");

    doc.setFontSize(12);
    // Here, margin + 10 means the text starts 10 mm inside the box from the left.
    doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
    doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
    doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);

    currentY += 45;

    // ================= ADVICE =================
    let advice = "";

    if (finalScore >= 8) {
      advice =
        "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
    } else if (finalScore >= 5) {
      advice =
        "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples.";
    } else {
      advice =
        "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

    doc.setFont("helvetica", "bold");
    doc.text("Professional Advice", margin + 10, currentY + 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    // splitTextToSize() automatically breaks long text into multiple lines according to the available width.
    const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
    // Prints those lines inside the advice box.
    doc.text(splitAdvice, margin + 10, currentY + 20);

    currentY += 50;

    // ================= QUESTION TABLE =================
    // Here you are using the jspdf-autotable library. It automatically creates a table inside your PDF.
    // doc: The PDF document where the table will be created.
    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      // These are the table column headings.
      head: [["#", "Question", "Score", "Feedback"]],
      body: questionWiseScore.map((q, i) => [
        `${i + 1}`,
        q.question,
        `${q.score}/10`,
        q.feedback,
      ]),
      styles: {
        fontSize: 9,
        // cellPadding: 5: Space inside each cell.
        // valign: "top": Text starts from the top of the cell.
        cellPadding: 5,
        valign: "top",
        textColor: [15, 23, 42],
      },
      // Styles the heading row:
      // - Indigo background.
      // - White text.
      // - Centre alignment.
      headStyles: {
        fillColor: [79, 70, 229],
        textColor: 255,
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" }, // index
        1: { cellWidth: 55 }, // question
        2: { cellWidth: 20, halign: "center" }, // score
        3: { cellWidth: "auto" }, // feedback auto means remaining space
      },
      // Gives alternate table rows a light-slate background.
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
    });

    doc.save("AI_Interview_Report.pdf");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Sticky Utility Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3.5">
            <button
              onClick={() => navigate("/history")}
              aria-label="Back to history"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer"
            >
              <FaArrowLeft className="h-3.5 w-3.5" />
            </button>

            <div className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                Evaluation Report
              </span>
              <h1 className="truncate text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                Interview Analytics Dashboard
              </h1>
            </div>
          </div>

          <button
            onClick={downloadPDF}
            className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-all duration-150 hover:bg-indigo-700 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <svg
              className="h-4 w-4 text-indigo-100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download PDF
          </button>
        </div>
      </header>

      {/* Main Analytics Workspace */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <p className="text-sm text-slate-500">
            AI-powered performance insights across {questionWiseScore.length}{" "}
            {questionWiseScore.length === 1 ? "evaluated question" : "evaluated questions"}.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Rail: Overall Score & Skill Breakdown */}
          <div className="space-y-6 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Overall Performance
                </h2>
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${getScoreBadgeClass(
                    finalScore
                  )}`}
                >
                  {getScoreTierLabel(finalScore)}
                </span>
              </div>

              <div className="mx-auto my-2 h-32 w-32 tabular-nums">
                <CircularProgressbar
                  value={percentage}
                  text={`${score}/10`}
                  strokeWidth={7}
                  styles={buildStyles({
                    textSize: "20px",
                    pathColor: ringColor,
                    textColor: "#0f172a",
                    trailColor: "#f1f5f9",
                    strokeLinecap: "round",
                  })}
                />
              </div>

              <p className="mt-3 text-center text-xs font-medium text-slate-400 tabular-nums">
                Composite Score · Out of 10
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5 text-center">
                <p className="text-sm font-semibold text-slate-900">
                  {performanceText}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {shortTagline}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Skill Evaluation
                </h2>
                <span className="text-xs text-slate-400 tabular-nums">Scale 0–10</span>
              </div>

              <div className="space-y-5">
                {skills.map((s, i) => (
                  <div key={i}>
                    <div className="mb-2 flex items-baseline justify-between text-sm">
                      <span className="font-medium text-slate-700">{s.label}</span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {s.value}
                        <span className="text-xs font-normal text-slate-400">/10</span>
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all duration-500 ease-out"
                        style={{ width: `${Math.min(Math.max(s.value * 10, 0), 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Trend Visualization & Detailed Breakdown */}
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.08 }}
              className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Performance Trend
                  </h2>
                  <p className="text-xs text-slate-500">
                    Question-by-question score trajectory
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-indigo-600" />
                  Score (0–10)
                </span>
              </div>

              <div className="h-64 w-full sm:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  {/* data={questionScoreData} → Provides the data that the chart will display. */}
                  <AreaChart
                    data={questionScoreData}
                    margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="scoreAreaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e2e8f0"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      dy={8}
                    />
                    <YAxis
                      domain={[0, 10]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />
                    {/* Displays information when the user hovers over a point in the chart. */}
                    <Tooltip
                      cursor={{ stroke: "#cbd5e1", strokeWidth: 1, strokeDasharray: "4 4" }}
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #1e293b",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        color: "#f8fafc",
                        fontSize: "12px",
                        boxShadow: "0 4px 12px rgba(15,23,42,0.16)",
                      }}
                      itemStyle={{ color: "#e2e8f0", fontWeight: 600 }}
                      labelStyle={{ color: "#94a3b8", marginBottom: "2px" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#4f46e5"
                      fill="url(#scoreAreaGradient)"
                      strokeWidth={2.25}
                      activeDot={{
                        r: 5,
                        fill: "#4f46e5",
                        stroke: "#ffffff",
                        strokeWidth: 2,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.12 }}
              className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Question Breakdown
                  </h2>
                  <p className="text-xs text-slate-500">
                    Individual scores and qualitative AI review
                  </p>
                </div>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums">
                  {questionWiseScore.length} Total
                </span>
              </div>

              <div className="space-y-4">
                {questionWiseScore.map((q, i) => {
                  const qScore = q.score ?? 0;
                  return (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200/80 bg-white p-4 transition-colors duration-150 hover:border-slate-300 sm:p-5"
                    >
                      <div className="mb-3.5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 px-1.5 text-xs font-semibold text-slate-600 tabular-nums">
                            Q{i + 1}
                          </span>
                          <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px]">
                            {q.question || "Question not available"}
                          </p>
                        </div>

                        <div
                          className={`inline-flex w-fit shrink-0 items-center rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums ${getScoreBadgeClass(
                            qScore
                          )}`}
                        >
                          {qScore}/10
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-200/70 border-l-2 border-l-indigo-500 bg-slate-50/80 px-4 py-3">
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          AI Feedback
                        </p>
                        <p className="text-sm leading-relaxed text-slate-700">
                          {q.feedback && q.feedback.trim() !== ""
                            ? q.feedback
                            : "No feedback available for this question."}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Step3Report