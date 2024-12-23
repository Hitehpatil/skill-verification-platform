
import { useState } from "react";

export const FeedBack = () => {
  const [feedback, setFeedback] = useState({
    username: "",
    email: "",
    message: "",
  });
  const [responseMessage, setResponseMessage] = useState(""); // For feedback after submission

  // Handle input change
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFeedback({
      ...feedback,
      [name]: value,
    });
    setResponseMessage(""); // Clear response message on input change
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3080/api/form/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(feedback),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Server response:", data); // Log server response
        setResponseMessage("Feedback submitted successfully!");
        setFeedback({
          username: "",
          email: "",
          message: "",
        });
      } else {
        setResponseMessage("Failed to submit feedback. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      setResponseMessage("An error occurred. Please try again later.");
    }
  };

  return (
    <>
      <section className="section-contact">
        <div className="contact-content container">
          <h1 className="main-heading">Feedback Form</h1>
        </div>

        <div className="container grid grid-two-cols">
          <div className="contact-img">
            <img src="../images/register.png" alt="We are always ready to help" />
          </div>

          <section className="section-form">
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  autoComplete="off"
                  value={feedback.username}
                  onChange={handleInput}
                  required
                />
              </div>

              <div>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="off"
                  value={feedback.email}
                  onChange={handleInput}
                  required
                />
              </div>

              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  name="message"
                  id="message"
                  autoComplete="off"
                  value={feedback.message}
                  onChange={handleInput}
                  required
                  cols="30"
                  rows="6"
                ></textarea>
              </div>

              <div>
                <button type="submit">Submit</button>
              </div>
            </form>
            {responseMessage && <p className="response-message">{responseMessage}</p>}
          </section>
        </div>
      </section>
    </>
  );
};
