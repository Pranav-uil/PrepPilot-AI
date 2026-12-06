import React from 'react'
import { useState } from 'react'
import Step1SetUp from '../components/Step1SetUp'
import Step2Interview from '../components/Step2Interview'
import Step3Report from '../components/Step3Report' 

// Yes! InterviewPage is the parent component of all three components: Step1SetUp, Step2Interview, and Step3Report.
//Because InterviewPage renders all three components inside its JSX.
function InterviewPage() {
    const [step,setStep] = useState(1)
    const [interviewData,setInterviewData] = useState(null)

return (
<div className='min-h-screen bg-gray-50'>
  

{/* onStart does not run automatically inside the component. The child component must explicitly call onStart(data) to execute the function passed by the parent component. */}
{/* the Step1SetUp component renders only when step === 1. */}
{/* Yes, absolutely! Step1SetUp can render without the onStart function executing */}
{/* onStart executes only when the user clicks the button "START INTERVIEW" */}
{/* The function executes only when something inside Step1SetUp.jsx calls onStart(data). */}
  {step===1 && ( 
      <Step1SetUp onStart={(data)=>{
          setInterviewData(data);
      setStep(2)}}/>
  )}


    {step===2 && (
      // The parent sends the current interviewData to Step2Interview through a prop.
      <Step2Interview interviewData={interviewData}
      onFinish={(report)=>{setInterviewData(report);
          setStep(3)
      }}
      />
  )}

    {step===3 && (
      <Step3Report report={interviewData}/>
  )}


</div>
)
}

export default InterviewPage

// A prop is a piece of data passed from a parent component to a child component. It can be a variable, function, object, array, string, number, etc.

// interviewData (left side) → Prop name.
// interviewData (right side) → Variable whose value you are passing.