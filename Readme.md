# Skill Verification Platform

A full-stack AI-powered technical assessment platform where learners take timed skill tests (**1 minute per question**) across **10+ technologies**, powered by real-time question generation via the **Google Gemini API**.

- **Live Demo:** https://skills-verification.netlify.app/
- **Repository:** `https://github.com/Hitehpatil/skill-verification-platform
- **Built by:** [Hitesh Patil](https://github.com/Hitehpatil)

---

## Why I Built This
Static question banks get stale quickly and allow repeat-attempt memorization. This platform generates fresh, unique questions per attempt using the **Gemini API**, pairs them with instant explanations and performance analytics, and awards verifiable PDF certificates to top scorers.

---

## Key Features
- **Real-Time AI Question Generation:** Uses the **Gemini API** to produce a unique set of questions on every attempt—no fixed question bank.
- **Timed Technical Assessments:** Enforces **1 minute per question** across **10+ technologies**, including Python, Java, JavaScript, React, SQL, MongoDB, Node.js, and Kotlin.
- **Practical Question Types:** Focuses on identifying errors, debugging snippets, and completing code.
- **Authentication & Persistence:** Secure **JWT-based authentication** with user accounts and test history stored in **MongoDB**.
- **Analytics & Leaderboard:** Post-test results dashboard with interactive charts, global rank leaderboard, and detailed solutions for every question.
- **Automated PDF Certificates:** Generates downloadable certificates via **React PDF** for learners scoring **above 90%**, including name, score, date, and time.

---

## Tech Stack
| Layer | Technologies |
|---|---|
| **Frontend** | React.js, React PDF |
| **Backend** | Node.js, Express.js, REST APIs |
| **AI / LLM** | Google Gemini API |
| **Database** | MongoDB |
| **Auth** | JSON Web Tokens (JWT) |

---

## Screenshots
<!-- Replace with your own screenshots inside a /screenshots folder -->
| Home / Tech Selection | Live Test Interface | Results & Certificate |
|---|---|---|
| ![Home](screenshots/home.png) | ![Test](screenshots/test.png) | ![Results](screenshots/results.png) |

---

## Getting Started (Local Setup)

### 1. Clone the repository
```bash
git clone [ADD-YOUR-GITHUB-REPO-URL]
cd [ADD-YOUR-REPO-FOLDER]
```

### 2. Install dependencies
```bash
# Backend (adjust folder names if different)
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Configure environment variables
Create a `.env` file in your backend folder (update variable names to match your codebase):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Run the application
```bash
# Start backend
cd server
npm run dev

# Start frontend
cd ../client
npm start
```

---

## Future Improvements
- Add adaptive difficulty scaling based on live user accuracy.
- Store certificate verification IDs for public credential lookup.
- Add automated backend/frontend test suites and CI checks.

---

## Contact
- **GitHub:** [@Hitehpatil](https://github.com/Hitehpatil)
- **LinkedIn:** [Hitesh Patil](https://www.linkedin.com/in/hitesh-patil-49aa13265/)
- **Email:** patil.h9560@gmail.com
