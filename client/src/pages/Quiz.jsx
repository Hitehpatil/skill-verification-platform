// // eslint-disable-next-line no-unused-vars
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Quiz.css";

// const Quiz = () => {
//   const navigate = useNavigate();

//   // Total of 7 questions
//   const questions = [
//     {
//       question: "What does HTML stand for?",
//       options: [
//         "HyperText Markup Language",
//         "HyperTool Multi Language",
//         "HomeTool Markup Language",
//         "HyperTransfer Markup Language",
//       ],
//       correctAnswer: 0,
//     },
//     {
//       question: "Which HTML tag is used to define an unordered list?",
//       options: ["<ul>", "<ol>", "<li>", "<list>"],
//       correctAnswer: 0,
//     },
//     {
//       question: "What is the correct HTML element for inserting a line break?",
//       options: ["<br>", "<lb>", "<break>", "<line>"],
//       correctAnswer: 0,
//     },
//     {
//       question: "Which attribute is used to provide a unique identifier for an HTML element?",
//       options: ["id", "class", "name", "unique"],
//       correctAnswer: 0,
//     },
//     {
//       question: "Which tag is used to define a table header?",
//       options: ["<th>", "<tr>", "<td>", "<header>"],
//       correctAnswer: 0,
//     },
//     {
//       question: "Which HTML tag defines the main content of a document?",
//       options: ["<header>", "<main>", "<body>", "<content>"],
//       correctAnswer: 1,
//     },
//     {
//       question: "What does the <meta> tag provide in HTML?",
//       options: [
//         "Provides metadata about the HTML document",
//         "Defines the structure of the HTML document",
//         "Creates links to external resources",
//         "None of the above",
//       ],
//       correctAnswer: 0,
//     },
//   ];

//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [selectedOptions, setSelectedOptions] = useState([]);
//   const [showModal, setShowModal] = useState(true);
//   const [userName, setUserName] = useState("");
//   const [userEmail, setUserEmail] = useState(""); // New state for email
//   const [showInstructions, setShowInstructions] = useState(false);
//   const [isReady, setIsReady] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
//   const [randomQuestions, setRandomQuestions] = useState([]); // Array for random 3 questions

//   // Timer logic
//   useEffect(() => {
//     if (!showModal) {
//       const timer = setInterval(() => {
//         setTimeLeft((prevTimeLeft) => {
//           if (prevTimeLeft <= 1) {
//             clearInterval(timer);
//             handleSubmit(); // Automatically submit the quiz when time is up
//             return 0;
//           }
//           return prevTimeLeft - 1;
//         });
//       }, 1000);

//       return () => clearInterval(timer); // Cleanup timer on component unmount
//     }
//   }, [showModal]);

//   // Randomly pick 5 questions out of 7
//   useEffect(() => {
//     const randomizeQuestions = () => {
//       const shuffledQuestions = [...questions]
//         .sort(() => Math.random() - 0.5) // Shuffle the questions
//         .slice(0, 5); // Pick only the first 5 questions
//       setRandomQuestions(shuffledQuestions);
//     };

//     randomizeQuestions();
//   }, []); // Empty dependency array to run only once

//   const handleOptionSelect = (optionIndex) => {
//     const newSelectedOptions = [...selectedOptions];
//     newSelectedOptions[currentQuestionIndex] = optionIndex;
//     setSelectedOptions(newSelectedOptions);
//   };

//   const handleNextQuestion = () => {
//     if (currentQuestionIndex < randomQuestions.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//     }
//   };

//   const handlePreviousQuestion = () => {
//     if (currentQuestionIndex > 0) {
//       setCurrentQuestionIndex(currentQuestionIndex - 1);
//     }
//   };

//   const handleSubmit = async () => {
//     let score = 0;
//     randomQuestions.forEach((question, index) => {
//       if (question.correctAnswer === selectedOptions[index]) {
//         score++;
//       }
//     });

//     try {
//       const response = await fetch("http://localhost:3080/api/results/save-result", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: userName,
//           email: userEmail, // Send email with the result
//           score,
//           totalQuestions: randomQuestions.length,
//         }),
//       });

//       if (response.ok) {
//         navigate("/result", {
//           state: { score, totalQuestions: randomQuestions.length, userName, userEmail }, // Pass email to result page
//         });
//       }
//     } catch (error) {
//       console.error("Failed to save result:", error);
//     }
//   };

//   const handleModalNext = () => {
//     if (userName.trim() === "" || userEmail.trim() === "") {
//       alert("Please enter both your name and email to proceed.");
//       return;
//     }
//     setShowInstructions(true);
//   };

//   const handleStartTest = () => {
//     if (!isReady) {
//       alert("Please check the box to confirm you are ready to begin.");
//       return;
//     }
//     setShowModal(false);
//   };

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${minutes.toString().padStart(2, "0")}:${secs
//       .toString()
//       .padStart(2, "0")}`;
//   };

//   const showConfirmationPopup = () => {
//     if (window.confirm(`You have answered ${currentQuestionIndex + 1} question(s). Are you sure you want to submit?`)) {
//       handleSubmit();
//     }
//   };

//   return (
//     <>
//       {/* Modal */}
//       {showModal && (
//         <div className="modal">
//           {!showInstructions ? (
//             <div className="modal-content">
//               <h2>Welcome!</h2>
//               <p>Please enter your name and email to start the quiz. If you're eligible for a certificate, this name will be printed.</p>
//               <input
//                 type="text"
//                 placeholder="Enter your name"
//                 value={userName}
//                 onChange={(e) => setUserName(e.target.value)}
//                 className="modal-input"
//               />
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={userEmail}
//                 onChange={(e) => setUserEmail(e.target.value)}
//                 className="modal-input"
//               />
//               <button className="modal-button" onClick={handleModalNext}>
//                 Next
//               </button>
//             </div>
//           ) : (
//             <div className="modal-content">
//               <h2>Instructions</h2>
//               <ul>
//                 <li>You have 5 questions in this quiz.</li>
//                 <li>You have 5 minutes to complete the quiz.</li>
//                 <li>The test will be automatically submitted when time is up.</li>
//                 <li>Choose the correct option for each question.</li>
//               </ul>
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={isReady}
//                   onChange={() => setIsReady(!isReady)}
//                 />
//                 I am ready to begin
//               </label>
//               <button className="modal-button" onClick={handleStartTest}>
//                 Start Quiz
//               </button>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Quiz Section */}
//       {!showModal && (
//         <div className="quiz-container">
//           <div className="quiz-header">
//             <h1 className="quiz-title">HTML Quiz</h1>
//             <div className="timer">
//               Time Left:{" "}
//               <span className={`timer-countdown ${timeLeft <= 30 ? "warning" : ""}`}>
//                 {formatTime(timeLeft)}
//               </span>
//             </div>
//           </div>
//           <div className="question-container">
//             <h2 className="question-title">Question {currentQuestionIndex + 1}:</h2>
//             <p className="question-text">{randomQuestions[currentQuestionIndex].question}</p>
//             <ul className="options-list">
//               {randomQuestions[currentQuestionIndex].options.map((option, index) => (
//                 <li
//                   key={index}
//                   className={`option ${selectedOptions[currentQuestionIndex] === index ? "selected" : ""}`}
//                   onClick={() => handleOptionSelect(index)}
//                 >
//                   {option}
//                 </li>
//               ))}
//             </ul>
//             <div className="navigation-buttons">
//               {currentQuestionIndex > 0 && (
//                 <button className="back-button" onClick={handlePreviousQuestion}>
//                   Back
//                 </button>
//               )}
//               {currentQuestionIndex < randomQuestions.length - 1 ? (
//                 <button className="next-button" onClick={handleNextQuestion}>
//                   Next
//                 </button>
//               ) : (
//                 <button className="submit-button" onClick={showConfirmationPopup}>
//                   Submit Test
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Quiz;




import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Quiz.css";

const Quiz = () => {
  const navigate = useNavigate();

  // Total of 7 questions
  const questions = [
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HyperTool Multi Language",
        "HomeTool Markup Language",
        "HyperTransfer Markup Language",
      ],
      correctAnswer: 0,
    },
    {
      question: "Which HTML tag is used to define an unordered list?",
      options: ["<ul>", "<ol>", "<li>", "<list>"],
      correctAnswer: 0,
    },
    {
      question: "What is the correct HTML element for inserting a line break?",
      options: ["<br>", "<lb>", "<break>", "<line>"],
      correctAnswer: 0,
    },
    {
      question: "Which attribute is used to provide a unique identifier for an HTML element?",
      options: ["id", "class", "name", "unique"],
      correctAnswer: 0,
    },
    {
      question: "Which tag is used to define a table header?",
      options: ["<th>", "<tr>", "<td>", "<header>"],
      correctAnswer: 0,
    },
    {
      question: "Which HTML tag defines the main content of a document?",
      options: ["<header>", "<main>", "<body>", "<content>"],
      correctAnswer: 1,
    },
    {
      question: "What does the <meta> tag provide in HTML?",
      options: [
        "Provides metadata about the HTML document",
        "Defines the structure of the HTML document",
        "Creates links to external resources",
        "None of the above",
      ],
      correctAnswer: 0,
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [showModal, setShowModal] = useState(true);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState(""); // New state for email
  const [showInstructions, setShowInstructions] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [randomQuestions, setRandomQuestions] = useState([]); // Array for random 5 questions

  // Timer logic
  useEffect(() => {
    if (!showModal) {
      const timer = setInterval(() => {
        setTimeLeft((prevTimeLeft) => {
          if (prevTimeLeft <= 1) {
            clearInterval(timer);
            handleSubmit(); // Automatically submit the quiz when time is up
            return 0;
          }
          return prevTimeLeft - 1;
        });
      }, 1000);

      return () => clearInterval(timer); // Cleanup timer on component unmount
    }
  }, [showModal]);

  // Randomly pick 5 questions out of 7
  useEffect(() => {
    const randomizeQuestions = () => {
      const shuffledQuestions = [...questions]
        .sort(() => Math.random() - 0.5) // Shuffle the questions
        .slice(0, 5); // Pick only the first 5 questions
      setRandomQuestions(shuffledQuestions);
    };

    randomizeQuestions();
  }, []); // Empty dependency array to run only once

  const handleOptionSelect = (optionIndex) => {
    const newSelectedOptions = [...selectedOptions];
    newSelectedOptions[currentQuestionIndex] = optionIndex;
    setSelectedOptions(newSelectedOptions);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < randomQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    let score = 0;
    randomQuestions.forEach((question, index) => {
      if (question.correctAnswer === selectedOptions[index]) {
        score++;
      }
    });

    // Sending the result to the backend with email and score
    try {
      const response = await fetch("http://localhost:3080/api/results/save-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: userName,
          email: userEmail, // Send email with the result
          score,
          totalQuestions: randomQuestions.length,
        }),
      });

      if (response.ok) {
        navigate("/result", {
          state: { score, totalQuestions: randomQuestions.length, userName, userEmail }, // Pass email to result page
        });
      }
    } catch (error) {
      console.error("Failed to save result:", error);
    }
  };

  const handleModalNext = () => {
    if (userName.trim() === "" || userEmail.trim() === "") {
      alert("Please enter both your name and email to proceed.");
      return;
    }
    setShowInstructions(true);
  };

  const handleStartTest = () => {
    if (!isReady) {
      alert("Please check the box to confirm you are ready to begin.");
      return;
    }
    setShowModal(false);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const showConfirmationPopup = () => {
    if (window.confirm(`You have answered ${currentQuestionIndex + 1} question(s). Are you sure you want to submit?`)) {
      handleSubmit();
    }
  };

  return (
    <>
      {/* Modal */}
      {showModal && (
        <div className="modal">
          {!showInstructions ? (
            <div className="modal-content">
              <h2>Welcome!</h2>
              <p>Please enter your name and email to start the quiz. If you're eligible for a certificate, this name will be printed.</p>
              <input
                type="text"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="modal-input"
              />
              <input
                type="email"
                placeholder="Enter your email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="modal-input"
              />
              <button className="modal-button" onClick={handleModalNext}>
                Next
              </button>
            </div>
          ) : (
            <div className="modal-content">
              <h2>Instructions</h2>
              <ul>
                <li>You have 5 questions in this quiz.</li>
                <li>You have 5 minutes to complete the quiz.</li>
                <li>The test will be automatically submitted when time is up.</li>
                <li>Choose the correct option for each question.</li>
              </ul>
              <label>
                <input
                  type="checkbox"
                  checked={isReady}
                  onChange={() => setIsReady(!isReady)}
                />
                I am ready to begin
              </label>
              <button className="modal-button" onClick={handleStartTest}>
                Start Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* Quiz Section */}
      {!showModal && (
        <div className="quiz-container">
          <div className="quiz-header">
            <h1 className="quiz-title">HTML Quiz</h1>
            <div className="timer">
              Time Left:{" "}
              <span className={`timer-countdown ${timeLeft <= 30 ? "warning" : ""}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          <div className="question-container">
            <h2 className="question-title">Question {currentQuestionIndex + 1}:</h2>
            <p className="question-text">{randomQuestions[currentQuestionIndex].question}</p>
            <ul className="options-list">
              {randomQuestions[currentQuestionIndex].options.map((option, index) => (
                <li
                  key={index}
                  className={`option ${selectedOptions[currentQuestionIndex] === index ? "selected" : ""}`}
                  onClick={() => handleOptionSelect(index)}
                >
                  {option}
                </li>
              ))}
            </ul>
            <div className="navigation-buttons">
              {currentQuestionIndex > 0 && (
                <button className="back-button" onClick={handlePreviousQuestion}>
                  Back
                </button>
              )}
              {currentQuestionIndex < randomQuestions.length - 1 ? (
                <button className="next-button" onClick={handleNextQuestion}>
                  Next
                </button>
              ) : (
                <button className="submit-button" onClick={showConfirmationPopup}>
                  Submit Test
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Quiz;
