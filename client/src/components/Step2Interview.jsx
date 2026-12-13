// import React from 'react'
// // femaleVideo is a JavaScript variable containing the video URL or imported video path.
// import maleVideo from "../assets/videos/male-ai.mp4"
// import femaleVideo from "../assets/videos/female-ai.mp4"
// import Timer from './Timer'
// import { motion } from "motion/react"
// import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
// import { useState } from 'react'
// import { useRef } from 'react'
// import { useEffect } from 'react' 
// import axios from "axios"
// import { serverUrl } from '../App'
// import { BsArrowRight } from 'react-icons/bs'

// function Step2Interview({interviewData, onFinish}) {
//     const { interviewId, questions, userName } = interviewData;
//   const [isIntroPhase, setIsIntroPhase] = useState(true);

//   const [isMicOn, setIsMicOn] = useState(true);
//   //useState → Update UI.
// //useRef → Store values without updating UI.
//   const recognitionRef = useRef(null); 
//   const [isAIPlaying, setIsAIPlaying] = useState(false);

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [answer, setAnswer] = useState("");
//   const [feedback, setFeedback] = useState("");
//   const [timeLeft, setTimeLeft] = useState(
//     questions[0]?.timeLimit || 60
//   );
//   const [selectedVoice, setSelectedVoice] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [voiceGender, setVoiceGender] = useState("female");
//   const [subtitle, setSubtitle] = useState("");
//  const videoRef = useRef(null);
//  const isRecognizingRef = useRef(false); // gp
// const currentQuestion = questions[currentIndex];

// useEffect(() => {
//   //Your function identifies whether the available AI-generated browser voice is likely male-type or female-type, based on its name.
//     const loadVoices = () => {
//       //speechSynthesis -  It's a built-in browser feature that converts text into speech (voice).
//       //getVoices() -  Returns a list of voices available in your browser.
//       const voices = window.speechSynthesis.getVoices();
//       if (!voices.length) return;

//       // Try known female voices first
//       const femaleVoice =
//       ////Remember: .find() returns only the first matching element, not all matching elements.
//         voices.find(v =>
//           v.name.toLowerCase().includes("zira") ||
//           v.name.toLowerCase().includes("samantha") ||
//           v.name.toLowerCase().includes("female")
//         );

//       if (femaleVoice) {
//         setSelectedVoice(femaleVoice);
//         setVoiceGender("female");
//         return;
//       }

//       // Try known male voices
//       const maleVoice =
//       voices.find(v =>
//           v.name.toLowerCase().includes("david") ||
//           v.name.toLowerCase().includes("mark") ||
//           v.name.toLowerCase().includes("male")
//         );

//       if (maleVoice) {
//         setSelectedVoice(maleVoice);
//         setVoiceGender("male");
//         return;
//       }

//       // Fallback: first voice (assume female)
//       setSelectedVoice(voices[0]);
//       setVoiceGender("female");
//     };

//     loadVoices();
//     window.speechSynthesis.onvoiceschanged = loadVoices;

//   }, [])
//   const videoSource = voiceGender === "male" ? maleVideo : femaleVideo;

//   /* ---------------- SPEAK FUNCTION ---------------- */
//   // convert text into voice
//   const speakText = (text) => {
//     //This code checks whether text-to-speech is supported and a voice has been selected before continuing.
//     return new Promise((resolve) => {
//       if (!window.speechSynthesis || !selectedVoice) {
//     // resolve() - This indicates that the Promise has completed successfully.
//         resolve();
//         return;
//       }

//       window.speechSynthesis.cancel();

//       // Add natural pauses after commas and periods
//       const humanText = text
//         .replace(/,/g, ", ... ")
//         .replace(/\./g, ". ... ");

// //  SpeechSynthesisUtterance() -  It's a built-in JavaScript Web Speech API constructor. It creates an object containing the text and speech settings.
// //This line converts your text into a speech instruction that the browser can speak.
//       const utterance = new SpeechSynthesisUtterance(humanText);

//       utterance.voice = selectedVoice;

//       // Human-like pacing
//       utterance.rate = 0.92;     // slightly slower than normal
//       utterance.pitch = 1.05;    // small warmth
//       utterance.volume = 1;

//       utterance.onstart = () => {
//         setIsAIPlaying(true);
//           stopMic();
//         // .current → accesses the referenced element.
//         videoRef.current?.play();
//       };

// // This executes automatically when the speech finishes.
//       utterance.onend = () => {
//         videoRef.current?.pause();
      
//         // Resets video to the beginning
//         videoRef.current.currentTime = 0;
//         setIsAIPlaying(false);
// // Delays execution by 300 milliseconds
// //This creates a small delay  of 300ms so the subtitles don't disappear immediately when the AI finishes speaking.
// if(isMicOn) {
//   startMic();
// }

//         setTimeout(() => {
//           setSubtitle("");
//           resolve();
//         }, 300);
//       };


//       setSubtitle(text);
// // .speak()- Tells the browser to speak the provided text.
//       window.speechSynthesis.speak(utterance);
//     });
//   };

//  useEffect(() => {
//     if (!selectedVoice) {
//       return;
//     }
//     const runIntro = async () => {
//       if (isIntroPhase) {
//         await speakText(
//           `Hi ${userName}, it's great to meet you today. I hope you're feeling confident and ready.`
//         );

//         await speakText(
//           "I'll ask you a few questions. Just answer naturally, and take your time. Let's begin."
//         );

//         setIsIntroPhase(false)
//       } else if (currentQuestion) {
//         //This statement pauses the execution of an async function for 800 milliseconds (0.8 seconds).
//         //Here, r is simply a short name for resolve.
//         //resolve → fulfills the Promise after 800 milliseconds.
//         await new Promise(r => setTimeout(r, 800));

//         // If last question (hard level)
//         if (currentIndex === questions.length - 1) {
//           await speakText("Alright, this one might be a bit more challenging.");
//         }

//         await speakText(currentQuestion.question);

//         if(isMicOn) {
//           startMic();
//         }
    
//       }

//     }

//     runIntro()


//   }, [selectedVoice, isIntroPhase, currentIndex])


//     useEffect(() => {
//     if (isIntroPhase) return;
//     if (!currentQuestion) return;
//     //This code creates a countdown timer in React that decreases timeLeft by 1 every second. When it reaches zero, the timer stops automatically.
//     //setInterval() executes a function repeatedly.
// //1000 means 1000 milliseconds = 1 second.
// //timer stores the interval ID so we can stop it later.
//     const timer = setInterval(() => {
//       //Here, prev represents the previous value of timeLeft.
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           //clearInterval(timer) stops the timer.
//           clearInterval(timer)
//           return 0;
//         }
//         return prev - 1

//       })
//     }, 1000);
// //This is called a cleanup function in React's useEffect.
// // It runs when:
// // - The component unmounts.
// // - isIntroPhase changes.
// // - currentIndex changes and the effect runs again.
//     return () => clearInterval(timer)
// //Whenever either value changes(isIntroPhase, currentIndex), React:
// // 1. Runs the previous cleanup function.
// // 2. Executes the effect again.
//   }, [isIntroPhase, currentIndex])

//    useEffect(() => {
//   if (!isIntroPhase && currentQuestion) {
//     setTimeLeft(currentQuestion.timeLimit || 60);
//   }
// }, [currentIndex]);

// //This code implements Speech Recognition (Voice-to-Text) in your React AI interviewer.
//     useEffect(() => {
//       //webkitSpeechRecognition is a browser API for speech recognition.
//       //If the browser doesn't support speech recognition, the remaining code won't execute.
//     if (!("webkitSpeechRecognition" in window)) return;

// // Creates a new speech recognition instance.
//     const recognition = new window.webkitSpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.continuous = true;
//     //Returns final recognized text instead of temporary, unfinished results
//     recognition.interimResults = false;

//     //This function executes whenever speech recognition produces a result.
// //     recognition.onresult = (event) => {
// //       //event.results: Contains an array of recognized speech results.
// //       const transcript =
// //         event.results[event.results.length - 1][0].transcript;
// // // Appends the newly recognized text to the previous answer.
// //       setAnswer((prev) => prev + " " + transcript);
// //     };

//  //This function executes whenever speech recognition produces a result.
// recognition.onresult = (event) => {            
//   let transcript = "";
// //This code is used to extract only newly received, finalized speech from the browser's recognition results.
//   for (let i = event.resultIndex; i < event.results.length; i++) {
//     if (event.results[i].isFinal) {
//       transcript += event.results[i][0].transcript + " ";
//     }
//   }

//   if (transcript.trim()) {
//     setAnswer(prev => (prev + " " + transcript).trim());
//   }
// //This code tells your application that Speech Recognition has stopped, so it should update its status.
//   recognition.onend = () => {
//   isRecognizingRef.current = false;
// };
// };
// //Stores the recognition object inside a React ref.
//     recognitionRef.current = recognition;

//   }, []);



//   //  const startMic = () => {
//   //   //Because you don't want the AI's own voice to be captured as the candidate's answer. so (!isAIPlaying)
//   //   if (recognitionRef.current && !isAIPlaying) {
//   //     try {
//   //        //start the microphone's speech recognition process.
//   //       recognitionRef.current.start();
//   //     } catch (error){ 
//   //         console.error("Microphone error:", error);
//   //     }
//   //   }
//   // };

//   // const stopMic = () => {
//   //   //Prevents accessing a missing recognition object.
//   //   if (recognitionRef.current) {
//   //     //Stops the microphone's speech recognition process.
//   //     recognitionRef.current.stop();
//   //   }
//   // };

//   const startMic = () => {
//     //Because you don't want the AI's own voice to be captured as the candidate's answer. so (!isAIPlaying)
//   if (recognitionRef.current && !isAIPlaying && !isRecognizingRef.current) {
//     try {
//       //start the microphone's speech recognition process.
//       recognitionRef.current.start();
//       isRecognizingRef.current = true;
//     } catch (error) {
//       console.error("Microphone error:", error);
//     }
//   }
// };

// const stopMic = () => {
//   //Prevents accessing a missing recognition object.
//   if (recognitionRef.current && isRecognizingRef.current) {
//     recognitionRef.current.stop();
//     isRecognizingRef.current = false;
//   }
// };


//   const toggleMic = () => {
//     if (isMicOn) {
//       stopMic();
//     } else {
//       startMic();
//     }
//     setIsMicOn(!isMicOn);
//   };


//    const submitAnswer = async () => {
//     if (isSubmitting) return;
//     stopMic()
//     setIsSubmitting(true)

//     try {
//       const result = await axios.post(serverUrl + "/api/interview/submit-answer", {
//         interviewId,
//         questionIndex: currentIndex,
//         answer,
//         timeTaken:
//           currentQuestion.timeLimit - timeLeft,
//       } , {withCredentials:true})

//       setFeedback(result.data.feedback)
//       speakText(result.data.feedback)
//       setIsSubmitting(false)
//     } catch (error) {
// console.log(error)
// setIsSubmitting(false)
//     }
//   }

//   // for next question handling
//    const handleNext =async () => {
//     setAnswer("");
//     setFeedback("");

//     if (currentIndex + 1 >= questions.length) {
//       finishInterview();
//       return;
//     }

//     await speakText("Alright, let's move to the next question.");

//     setCurrentIndex(currentIndex + 1);
//     setTimeout(() => {
//       if (isMicOn) startMic();
//     }, 500);
// }

//  const finishInterview = async () => {
//     stopMic()
//     setIsMicOn(false)
//     try {
//       const result = await axios.post(serverUrl+ "/api/interview/finish" , { interviewId} , {withCredentials:true})

//       console.log(result.data)
//       onFinish(result.data) // step3Report.jsx m use hoga
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   useEffect(() => {
//     if (isIntroPhase) return;
//     if (!currentQuestion) return;

//     if (timeLeft === 0 && !isSubmitting && !feedback) {
//       submitAnswer()
//     }
//   }, [timeLeft]);

// //This code is used for cleanup in React when your AI interviewer component is removed from the screen (unmounts).
// //Its main purpose is to prevent the microphone and AI voice from continuing to run in the background.
//   useEffect(() => {
//     //cleanup functions
//     return () => {
//       //if (recognitionRef.current) : Checks whether the speech recognition object exists.
//       if (recognitionRef.current) {
//         //stop() = Stop listening, but try to save the final words.
//        //abort() = Stop immediately, don't try to save unfinished speech.
//         recognitionRef.current.stop();
//         recognitionRef.current.abort();
//       }

//       //Stops currently playing speech.
//       //Clears pending speech from the queue.
//       window.speechSynthesis.cancel();
//     };
//   }, []);

//   return (
//     <div className='min-h-screen bg-linear-to-br from-emerald-50 via-white to-teal-100 flex items-center justify-center p-4 sm:p-6'>
      
//       <div className='w-full max-w-350 min-h-[80vh] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col lg:flex-row overflow-hidden'>
//       {/* video section */}
//       <div className='w-full lg:w-[35%] bg-white flex flex-col items-center p-6 space-y-6 border-r border-gray-200'>
//         <div className='w-full max-w-md rounded-2xl overflow-hidden shadow-xl'>
//           <video src={videoSource}
//           key={videoSource}
//           ref={videoRef}
//              muted
//               playsInline
//               preload="auto"
//               className="w-full h-auto object-cover"
//            />
//         </div>
//              {/* subtitle  pending */}
//            {subtitle && (
//             <div className='w-full max-w-md bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm'>
//               <p className='text-gray-700 text-sm sm:text-base font-medium text-center leading-relaxed'>{subtitle}</p>
//             </div>
//           )}

//              {/* timer Area */}
//            <div className='w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-md p-6 space-y-5'>
//             <div className='flex justify-between items-center'>
//               <span className='text-sm text-gray-500'>
//                 Interview Status
//               </span>
//               {isAIPlaying && <span className='text-sm font-semibold text-emerald-600'>
//                 {isAIPlaying ? "AI Speaking" : ""}
//               </span>}
//             </div>

//             <div className="h-px bg-gray-200"> </div>
//             <div className='flex justify-center'>
//            <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
//             </div>
//             <div className="h-px bg-gray-200"> </div>

//             <div className='grid grid-cols-2 gap-6 text-center'>
//             <div>
//           <span className='text-2xl font-bold text-emerald-600'>{currentIndex + 1}</span>
//           <span className='text-xs text-gray-400'>Current Questions</span>
//         </div>

//         <div>
//           <span className='text-2xl font-bold text-emerald-600'>5</span>
//           <span className='text-xs text-gray-400'>{questions.length}</span>
//         </div>
//             </div>
//            </div>

//       </div>

//       {/* Text section */}
//       <div className='flex-1 flex flex-col p-4 sm:p-6 md:p-8 relative'>
//      <h2 className='text-xl sm:text-2xl font-bold text-emerald-600 mb-6'>
//             AI Smart Interview
//             </h2>
//     {!isIntroPhase && (<div className='relative mb-6 bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm'>
//     <p className='text-xs sm:text-sm text-gray-400 mb-2'>
//       Question {currentIndex + 1} of {questions.length}
//     </p>
//     <div className='text-base sm:text-lg font-semibold text-gray-800 leading-relaxed '>{currentQuestion?.question}</div>
//     </div>)
//     }

//      <textarea
//     placeholder="Type your answer here..."
//       onChange={(e) => setAnswer(e.target.value)}
//             value={answer}
//     className="flex-1 bg-gray-100 p-4 sm:p-6 rounded-2xl resize-none outline-none border border-gray-200 focus:ring-2 focus:ring-emerald-500 transition text-gray-800" />

//     {!feedback ? (<div  className='flex items-center gap-4 mt-6'>
//    <motion.button
//    onClick={toggleMic}
//    whileTap={{ scale: 0.9 }}
//     className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-black text-white shadow-lg'>
//    {isMicOn ? <FaMicrophone size={20} /> : <FaMicrophoneSlash size={20}/>}
//    </motion.button>
//    <motion.button 
//    onClick={submitAnswer}
//    disabled={isSubmitting}
//     whileTap={{ scale: 0.95 }}
//     className='flex-1 bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 sm:py-4 rounded-2xl shadow-lg hover:opacity-90 transition font-semibold disabled:bg-gray-500'>
//    {isSubmitting?"Submitting...":"Submit Answer"}
//    </motion.button>
//     </div>) : (
//       <motion.div
//         initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//             className='mt-6 bg-emerald-50 border border-emerald-200 p-5 rounded-2xl shadow-sm'>
//               <p className='text-emerald-700 font-medium mb-4'>{feedback}</p>

//               <button
//              onClick={handleNext}
//              className='w-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 rounded-xl shadow-md hover:opacity-90 transition flex items-center justify-center gap-1'>
//                 Next Question <BsArrowRight size={18}/>
//               </button>

//             </motion.div>
//     )}
//       </div>

//       </div>
//     </div> 
//   )
// }

// export default Step2Interview









// steps what i do inn
// Mount
//   ↓
// Load Voice
//   ↓
// Intro Speak
//   ↓
// Question Speak
//   ↓
// Mic ON
//   ↓
// Timer Running
//   ↓
// Submit
//   ↓
// Feedback Speak
//   ↓
// Next Question
//   ↓
// Repeat
//   ↓
// Finish









import React, { useState, useRef, useEffect } from 'react'
// femaleVideo is a JavaScript variable containing the video URL or imported video path.
import maleVideo from "../assets/videos/male-ai.mp4"
import femaleVideo from "../assets/videos/Female_video.mp4"
import Timer from './Timer'
import { motion } from "motion/react"
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import axios from "axios"
import { serverUrl } from '../App'
import { BsArrowRight } from 'react-icons/bs'

function Step2Interview({ interviewData, onFinish }) {
  const { interviewId, questions, userName } = interviewData;
  const [isIntroPhase, setIsIntroPhase] = useState(true);

  const [isMicOn, setIsMicOn] = useState(true);
  // useState → Update UI.
  // useRef → Store values without updating UI.
  const recognitionRef = useRef(null);
  const [isAIPlaying, setIsAIPlaying] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(
    questions[0]?.timeLimit || 60
  );
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState("female");
  const [subtitle, setSubtitle] = useState("");
  const videoRef = useRef(null);
  const isRecognizingRef = useRef(false); // gp
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    // Your function identifies whether the available AI-generated browser voice is likely male-type or female-type, based on its name.
    const loadVoices = () => {
      // speechSynthesis - It's a built-in browser feature that converts text into speech (voice).
      // getVoices() - Returns a list of voices available in your browser.
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      // Try known female voices first
      const femaleVoice =
        // Remember: .find() returns only the first matching element, not all matching elements.
        voices.find(v =>
          v.name.toLowerCase().includes("zira") ||
          v.name.toLowerCase().includes("samantha") ||
          v.name.toLowerCase().includes("female")
        );

      if (femaleVoice) {
        setSelectedVoice(femaleVoice);
        setVoiceGender("female");
        return;
      }

      // Try known male voices
      const maleVoice =
        voices.find(v =>
          v.name.toLowerCase().includes("david") ||
          v.name.toLowerCase().includes("mark") ||
          v.name.toLowerCase().includes("male")
        );

      if (maleVoice) {
        setSelectedVoice(maleVoice);
        setVoiceGender("male");
        return;
      }

      // Fallback: first voice (assume female)
      setSelectedVoice(voices[0]);
      setVoiceGender("female");
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

  }, [])
  const videoSource = voiceGender === "male" ? maleVideo : femaleVideo;

  /* ---------------- SPEAK FUNCTION ---------------- */
  // convert text into voice
  const speakText = (text) => {
    // This code checks whether text-to-speech is supported and a voice has been selected before continuing.
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !selectedVoice) {
        // resolve() - This indicates that the Promise has completed successfully.
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      // Add natural pauses after commas and periods
      const humanText = text
        .replace(/,/g, ", ... ")
        .replace(/\./g, ". ... ");

      // SpeechSynthesisUtterance() - It's a built-in JavaScript Web Speech API constructor. It creates an object containing the text and speech settings.
      // This line converts your text into a speech instruction that the browser can speak.
      const utterance = new SpeechSynthesisUtterance(humanText);

      utterance.voice = selectedVoice;

      // Human-like pacing
      utterance.rate = 0.92;     // slightly slower than normal
      utterance.pitch = 1.05;    // small warmth
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsAIPlaying(true);
        stopMic();
        // .current → accesses the referenced element.
        videoRef.current?.play();
      };

      // This executes automatically when the speech finishes.
      utterance.onend = () => {
        videoRef.current?.pause();

        // Resets video to the beginning
        videoRef.current.currentTime = 0;
        setIsAIPlaying(false);
        // Delays execution by 300 milliseconds
        // This creates a small delay of 300ms so the subtitles don't disappear immediately when the AI finishes speaking.
        if (isMicOn) {
          startMic();
        }

        setTimeout(() => {
          setSubtitle("");
          resolve();
        }, 300);
      };


      setSubtitle(text);
      // .speak()- Tells the browser to speak the provided text.
      window.speechSynthesis.speak(utterance);
    });
  };

  useEffect(() => {
    if (!selectedVoice) {
      return;
    }
    const runIntro = async () => {
      if (isIntroPhase) {
        await speakText(
          `Hi ${userName}, it's great to meet you today. I hope you're feeling confident and ready.`
        );

        await speakText(
          "I'll ask you a few questions. Just answer naturally, and take your time. Let's begin."
        );

        setIsIntroPhase(false)
      } else if (currentQuestion) {
        // This statement pauses the execution of an async function for 800 milliseconds (0.8 seconds).
        // Here, r is simply a short name for resolve.
        // resolve → fulfills the Promise after 800 milliseconds.
        await new Promise(r => setTimeout(r, 800));

        // If last question (hard level)
        if (currentIndex === questions.length - 1) {
          await speakText("Alright, this one might be a bit more challenging.");
        }

        await speakText(currentQuestion.question);

        if (isMicOn) {
          startMic();
        }

      }

    }

    runIntro()


  }, [selectedVoice, isIntroPhase, currentIndex])


  useEffect(() => {
    if (isIntroPhase) return;
    if (!currentQuestion) return;
    // This code creates a countdown timer in React that decreases timeLeft by 1 every second. When it reaches zero, the timer stops automatically.
    // setInterval() executes a function repeatedly.
    // 1000 means 1000 milliseconds = 1 second.
    // timer stores the interval ID so we can stop it later.
    const timer = setInterval(() => {
      // Here, prev represents the previous value of timeLeft.
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // clearInterval(timer) stops the timer.
          clearInterval(timer)
          return 0;
        }
        return prev - 1

      })
    }, 1000);
    // This is called a cleanup function in React's useEffect.
    // It runs when:
    // - The component unmounts.
    // - isIntroPhase changes.
    // - currentIndex changes and the effect runs again.
    return () => clearInterval(timer)
    // Whenever either value changes(isIntroPhase, currentIndex), React:
    // 1. Runs the previous cleanup function.
    // 2. Executes the effect again.
  }, [isIntroPhase, currentIndex])

  useEffect(() => {
    if (!isIntroPhase && currentQuestion) {
      setTimeLeft(currentQuestion.timeLimit || 60);
    }
  }, [currentIndex]);

  // This code implements Speech Recognition (Voice-to-Text) in your React AI interviewer.
  useEffect(() => {
    // webkitSpeechRecognition is a browser API for speech recognition.
    // If the browser doesn't support speech recognition, the remaining code won't execute.
    if (!("webkitSpeechRecognition" in window)) return;

    // Creates a new speech recognition instance.
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    // Returns final recognized text instead of temporary, unfinished results
    recognition.interimResults = false;

    // This function executes whenever speech recognition produces a result.
    recognition.onresult = (event) => {
      let transcript = "";
      // This code is used to extract only newly received, finalized speech from the browser's recognition results.
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + " ";
        }
      }

      if (transcript.trim()) {
        setAnswer(prev => (prev + " " + transcript).trim());
      }
      // This code tells your application that Speech Recognition has stopped, so it should update its status.
      recognition.onend = () => {
        isRecognizingRef.current = false;
      };
    };
    // Stores the recognition object inside a React ref.
    recognitionRef.current = recognition;

  }, []);

  const startMic = () => {
    // Because you don't want the AI's own voice to be captured as the candidate's answer. so (!isAIPlaying)
    if (recognitionRef.current && !isAIPlaying && !isRecognizingRef.current) {
      try {
        // start the microphone's speech recognition process.
        recognitionRef.current.start();
        isRecognizingRef.current = true;
      } catch (error) {
        console.error("Microphone error:", error);
      }
    }
  };

  const stopMic = () => {
    // Prevents accessing a missing recognition object.
    if (recognitionRef.current && isRecognizingRef.current) {
      recognitionRef.current.stop();
      isRecognizingRef.current = false;
    }
  };


  const toggleMic = () => {
    if (isMicOn) {
      stopMic();
    } else {
      startMic();
    }
    setIsMicOn(!isMicOn);
  };


  const submitAnswer = async () => {
    if (isSubmitting) return;
    stopMic()
    setIsSubmitting(true)

    try {
      const result = await axios.post(serverUrl + "/api/interview/submit-answer", {
        interviewId,
        questionIndex: currentIndex,
        answer,
        timeTaken:
          currentQuestion.timeLimit - timeLeft,
      }, { withCredentials: true })

      setFeedback(result.data.feedback)
      speakText(result.data.feedback)
      setIsSubmitting(false)
    } catch (error) {
      console.log(error)
      setIsSubmitting(false)
    }
  }

  // for next question handling
  const handleNext = async () => {
    setAnswer("");
    setFeedback("");

    if (currentIndex + 1 >= questions.length) {
      finishInterview();
      return;
    }

    await speakText("Alright, let's move to the next question.");

    setCurrentIndex(currentIndex + 1);
    setTimeout(() => {
      if (isMicOn) startMic();
    }, 500);
  }

  const finishInterview = async () => {
    stopMic()
    setIsMicOn(false)
    try {
      const result = await axios.post(serverUrl + "/api/interview/finish", { interviewId }, { withCredentials: true })

      console.log(result.data)
      onFinish(result.data) // step3Report.jsx m use hoga
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (isIntroPhase) return;
    if (!currentQuestion) return;

    if (timeLeft === 0 && !isSubmitting && !feedback) {
      submitAnswer()
    }
  }, [timeLeft]);

  // This code is used for cleanup in React when your AI interviewer component is removed from the screen (unmounts).
  // Its main purpose is to prevent the microphone and AI voice from continuing to run in the background.
  useEffect(() => {
    // cleanup functions
    return () => {
      // if (recognitionRef.current) : Checks whether the speech recognition object exists.
      if (recognitionRef.current) {
        // stop() = Stop listening, but try to save the final words.
        // abort() = Stop immediately, don't try to save unfinished speech.
        recognitionRef.current.stop();
        recognitionRef.current.abort();
      }

      // Stops currently playing speech.
      // Clears pending speech from the queue.
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Sticky Session Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
               Mock Interview
            </span>
            <h1 className="truncate text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              AI Smart Interview
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {isAIPlaying ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse" />
                AI Speaking
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                  isMicOn
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isMicOn ? "bg-emerald-500" : "bg-slate-400"
                  }`}
                />
                {isMicOn ? "Mic Active" : "Mic Muted"}
              </span>
            )}

            <span className="hidden rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums sm:inline-flex">
              Question {currentIndex + 1} / {questions.length}
            </span>
          </div>
        </div>
      </header>

      {/* Main Interview Workspace */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Rail: Video, Live Captions, Timer & Progress */}
          <div className="space-y-6 lg:col-span-4">
            {/* Interviewer Video Card */}
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="overflow-hidden rounded-lg border border-slate-200/60 bg-slate-900">
                <video
                  src={videoSource}
                  key={videoSource}
                  ref={videoRef}
                  muted
                  playsInline
                  preload="auto"
                  className="h-auto w-full object-cover"
                />
              </div>

              {/* Subtitle / Live Caption */}
              {subtitle && (
                <div className="mt-3 rounded-lg border border-slate-200/70 border-l-2 border-l-indigo-500 bg-slate-50/80 px-3.5 py-2.5">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Interviewer Caption
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {subtitle}
                  </p>
                </div>
              )}
            </div>

            {/* Timer & Session Metrics Card */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Interview Status
                </span>
                {isAIPlaying ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse" />
                    AI speaking
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-400">
                    {isIntroPhase ? "Introduction" : "In Progress"}
                  </span>
                )}
              </div>

              <div className="flex justify-center border-y border-slate-100 py-5">
                <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
              </div>

              <div className="mt-5 grid grid-cols-2 divide-x divide-slate-100 text-center">
                <div className="pr-3">
                  <span className="block text-2xl font-semibold text-slate-900 tabular-nums">
                    {currentIndex + 1}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    Current question
                  </span>
                </div>

                <div className="pl-3">
                  <span className="block text-2xl font-semibold text-slate-900 tabular-nums">
                    {questions.length}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    Total questions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Workspace: Prompt, Answer Input, Controls & Feedback */}
          <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7 lg:col-span-8">
            {/* Active Question Prompt */}
            {!isIntroPhase ? (
              <div className="mb-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 tabular-nums">
                    Question {currentIndex + 1} of {questions.length}
                  </span>
                  <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-inset ring-slate-200/80 tabular-nums">
                    {currentQuestion?.timeLimit || 60}s limit
                  </span>
                </div>
                <div className="text-base font-semibold leading-relaxed tracking-tight text-slate-900 sm:text-lg">
                  {currentQuestion?.question}
                </div>
              </div>
            ) : (
              <div className="mb-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                  Getting Started
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  The AI interviewer is introducing the session. Your first question will appear here automatically.
                </p>
              </div>
            )}

            {/* Answer Editor */}
            <div className="flex flex-1 flex-col">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="interview-answer"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Your Response
                </label>
                <span className="text-xs text-slate-400">
                  Speak with mic or type directly
                </span>
              </div>

              <textarea
                id="interview-answer"
                placeholder="Type your answer here..."
                onChange={(e) => setAnswer(e.target.value)}
                value={answer}
                className="min-h-[220px] flex-1 resize-none rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-150 hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:p-5 sm:text-[15px]"
              />
            </div>

            {/* Action Bar OR AI Feedback */}
            {!feedback ? (
              <div className="mt-5 flex items-center gap-3">
                <motion.button
                  onClick={toggleMic}
                  whileTap={{ scale: 0.96 }}
                  aria-label={isMicOn ? "Turn microphone off" : "Turn microphone on"}
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 cursor-pointer ${
                    isMicOn
                      ? "bg-slate-900 text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] hover:bg-slate-800"
                      : "border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                  }`}
                >
                  {isMicOn ? <FaMicrophone size={16} /> : <FaMicrophoneSlash size={16} />}
                </motion.button>

                <motion.button
                  onClick={submitAnswer}
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.99 }}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-indigo-600 px-5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:border disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none cursor-pointer"
                >
                  {isSubmitting ? "Submitting..." : "Submit Answer"}
                </motion.button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5 rounded-xl border border-slate-200/80 border-l-2 border-l-indigo-500 bg-slate-50/80 p-5"
              >
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                  AI Feedback
                </p>
                <p className="mb-5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {feedback}
                </p>

                <button
                  onClick={handleNext}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.24)] transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 cursor-pointer"
                >
                  Next question <BsArrowRight size={17} />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Step2Interview