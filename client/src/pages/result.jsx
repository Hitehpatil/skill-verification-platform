
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Bar, Pie, Line } from "react-chartjs-2"; // Import required charts
import { PDFDownloadLink } from "@react-pdf/renderer";
import "./result.css";
import { Certificate } from "../components/Certificate";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const Result = () => {
  const location = useLocation();
  const { score, totalQuestions, userName, userEmail } = location.state || {
    score: 0,
    totalQuestions: 0,
    userName: "",
    userEmail: "",
  };

  const [allResults, setAllResults] = useState([]);
  const [showCongratsPopup, setShowCongratsPopup] = useState(false);
  const [isDownloadable, setIsDownloadable] = useState(false);

  // Fetch all users' results for charts
  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await fetch("http://localhost:3080/api/results");
        const data = await response.json();
        setAllResults(data);
      } catch (error) {
        console.error("Failed to fetch results:", error);
      }
    };

    fetchResults();
  }, []);

  // Check if the user has scored more than 75%
  useEffect(() => {
    if (score >= totalQuestions * 0.75) {
      setIsDownloadable(true);
    }
    setShowCongratsPopup(true);
  }, [score, totalQuestions]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
  };

  const getAllResultsChartData = () => ({
    labels: allResults.map((result) => result.name),
    datasets: [
      {
        label: "Scores of all users",
        data: allResults.map((result) => result.score),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  });

  const getPieChartData = () => ({
    labels: ["Correct", "Wrong"],
    datasets: [
      {
        label: "Quiz Performance",
        data: [score, totalQuestions - score],
        backgroundColor: ["#36A2EB", "#FF6384"],
      },
    ],
  });

  // Line Chart Data: Score Analysis
  const getLineChartData = () => {
    const questionNumbers = Array.from({ length: totalQuestions }, (_, i) => i + 1); // Question numbers
    const scores = Array(totalQuestions).fill(0).map((_, i) => (i < score ? i + 1 : null)); // User score for each question
    return {
      labels: questionNumbers,
      datasets: [
        {
          label: "Score Analysis",
          data: scores,
          borderColor: "rgba(255, 99, 132, 1)",
          backgroundColor: "rgba(255, 99, 132, 0.2)",
          pointBackgroundColor: "rgba(255, 99, 132, 1)",
          pointBorderColor: "rgba(255, 99, 132, 1)",
          fill: true,
          tension: 0.4, // Smooth curve
        },
      ],
    };
  };

  // Bar Chart Data: Total Questions vs. Attempted
  const getAttemptBarChartData = () => ({
    labels: ["Total Questions", "Attempted"],
    datasets: [
      {
        label: "Questions Overview",
        data: [totalQuestions, score],
        backgroundColor: ["#FF6384", "#36A2EB"],
      },
    ],
  });

  const saveResult = async () => {
    const resultData = {
      name: userName,
      email: userEmail,
      score,
      totalQuestions,
    };

    try {
      const response = await fetch("http://localhost:3080/api/save-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resultData),
      });

      const data = await response.json();
      if (data.message === "Result saved successfully") {
        console.log("Result saved to the database");
      }
    } catch (error) {
      console.error("Error saving result:", error);
    }
  };

  useEffect(() => {
    saveResult(); // Save the result once the page loads
  }, [score, totalQuestions, userName, userEmail]);

  return (
    <div className="result-container">
      <h1>Quiz Results</h1>
      <p>Name: {userName}</p>
      <p>Email: {userEmail}</p>
      <p>Score: {score}/{totalQuestions}</p>

      {/* Progress Bar */}
      <div className="score-bar">
        <div
          className="score-bar-filled"
          style={{ width: `${(score / totalQuestions) * 100}%` }}
        ></div>
      </div>
      <p className="score-bar-label">
        Your Score: {score}/{totalQuestions}
      </p>

      {/* Charts Section */}
      <div className="charts-container">
        {/* Pie Chart */}
        <div className="chart-wrapper">
          <h2>Performance Overview</h2>
          <div style={{ width: "400px", height: "400px" }}>
            <Pie data={getPieChartData()} options={chartOptions} />
          </div>
        </div>

        {/* Bar Chart: Total Questions vs Attempted */}
        <div className="chart-wrapper">
          <h2>Total Questions vs Attempted</h2>
          <div style={{ width: "400px", height: "400px" }}>
            <Bar data={getAttemptBarChartData()} options={chartOptions} />
          </div>
        </div>

        {/* Line Chart: Score Analysis */}
        <div className="chart-wrapper">
          <h2>Score Analysis (Question-wise)</h2>
          <div style={{ width: "500px", height: "400px" }}>
            <Line data={getLineChartData()} options={chartOptions} />
          </div>
        </div>

        {/* Bar Chart: Scores of All Users */}
        <div className="chart-wrapper">
          <h2>Scores of All Users</h2>
          <div style={{ width: "400px", height: "400px" }}>
            <Bar data={getAllResultsChartData()} options={chartOptions} />
          </div>
        </div>
      </div>

      {showCongratsPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            {isDownloadable ? (
              <>
                <h2>🎉 Congratulations, {userName}!</h2>
                <p>
                  You've scored more than 75% on the quiz. You are eligible for a
                  certificate! 🎓
                </p>
                <PDFDownloadLink
                  document={
                    <Certificate
                      userName={userName}
                      userEmail={userEmail}
                      score={score}
                      totalQuestions={totalQuestions}
                    />
                  }
                  fileName={`${userName}-Quiz-Certificate.pdf`}
                >
                  {({ loading }) =>
                    loading ? (
                      "Generating certificate..."
                    ) : (
                      <button className="popup-button">Download Certificate</button>
                    )
                  }
                </PDFDownloadLink>
              </>
            ) : (
              <>
                <h2>😞 Sorry, {userName}!</h2>
                <p>
                  You didn't score more than 75%. But don't worry, try again! Keep
                  up the great work! 💪
                </p>
              </>
            )}
            <button onClick={() => setShowCongratsPopup(false)} className="popup-button">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};





