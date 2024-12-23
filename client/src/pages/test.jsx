

// Test.jsx
// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Test = () => {
  const [tests, setTests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  
  useEffect(() => {
    const fetchTests = async () => {
      try {
        const response = await fetch("http://localhost:3080/api/data/test");
        if (!response.ok) {
          throw new Error("Failed to fetch tests");
        }
        const data = await response.json();
        setTests(data);
      } catch (error) {
        console.error("Error fetching tests:", error);
      }
    };

    fetchTests();
  }, []);

  const filteredTests = tests.filter((test) =>
    test.testName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStartTest = (testId) => {
    navigate(`/quiz/${testId}`);
  };

  return (
    <section className="test-section">
      <div className="test-container">
        <h1 className="test-heading">Available Tests</h1>
        <input
          type="text"
          className="test-search"
          placeholder="Search tests..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="test-grid">
        {filteredTests.length > 0 ? (
          filteredTests.map((test) => (
            <div className="test-card" key={test.testId}>
              <div className="test-card-details">
                <h2 className="test-name">{test.testName}</h2>
                <p className="test-description">{test.description}</p>
                <button
                  className="test-button"
                  onClick={() => handleStartTest(test.testId)} // Pass testId here
                >
                  Start Test
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="test-no-results">No tests found for {searchTerm}</p>
        )}
      </div>
    </section>
  );
};

