// import React from 'react'
// import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
// import 'react-circular-progressbar/dist/styles.css';
// function Timer({timeLeft, totalTime}) {
//     const percentage = (timeLeft/ totalTime)*100

//   return (
//     <div className ='w-20 h-20'>
//         <CircularProgressbar 
//         value={percentage} 
//         text={`${timeLeft}s`}
//           styles={buildStyles({
//           textSize: "28px",
//           pathColor: "#10b981",
//           textColor: "#ef4444",
//           trailColor: "#e5e7eb",
//         })} />
//     </div>
//   )
// }

// export default Timer









import React from 'react'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

function Timer({ timeLeft, totalTime }) {
  const percentage = (timeLeft / totalTime) * 100
  // Visual only: the ring turns rose for the last 10 seconds.
  const isLow = timeLeft <= 10

  return (
    <div className="h-24 w-24 tabular-nums">
      <CircularProgressbar
        value={percentage}
        text={`${timeLeft}s`}
        strokeWidth={7}
        styles={buildStyles({
          textSize: "22px",
          pathColor: isLow ? "#e11d48" : "#4f46e5",
          textColor: isLow ? "#e11d48" : "#0f172a",
          trailColor: "#f1f5f9",
          strokeLinecap: "round",
          pathTransitionDuration: 0.3,
        })}
      />
    </div>
  )
}

export default Timer
