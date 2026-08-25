# 🎙️ AI Resume Interviewer

> **A role-appropriate, realistic technical interview platform grounded 100% in the candidate's resume, powered by Anthropic Claude, React, Tailwind CSS, and Express.**

---

## 🌟 Key Features

1. **Strict Resume Grounding**: Every question is tied directly to the projects, frameworks, databases, and metrics from the candidate's uploaded or created resume.
2. **Dual Onboarding Paths**:
   - **Path A (Upload Resume)**: Parse PDF (`pdf-parse`), DOCX (`mammoth`), or plain text resumes directly into server/client state.
   - **Path B (Interactive Builder)**: Step-by-step 6-stage wizard to build a structured engineering resume from scratch with live preview.
3. **Deep Full-Stack & Engineering Probing**:
   - Client-server architecture & stack tradeoffs
   - Database schema design, indexing, and normalization
   - REST/GraphQL API design, JWT auth, rate limiting, and error handling
   - Frontend state management and bundle optimization
   - Security (SQLi/XSS prevention, secrets management)
   - Scalability, caching (Redis), and 10x traffic bottlenecks
   - Design change justifications
4. **Real-Time Interactive Chat**:
   - Single-turn structured Q&A pacing
   - Animated typing indicator
   - Progress bar tracking calibrated questions
   - Text-to-Speech (TTS) voice synthesis toggle
   - Slide-over "Resume Inspector" drawer to review context during the interview
5. **Comprehensive 10-Section Performance Report**:
   1. Overall Performance (Score out of 10 & justification)
   2. Key Strengths (with specific answer citations)
   3. Identified Mistakes & Actionable Fixes (What was said vs ideal answer)
   4. Technical Skills Analysis (Strong, weak, needs revision, unverified)
   5. Communication Analysis (STAR method, pacing, clarity)
   6. Resume Audit (Overstated claims, missing metrics, credibility)
   7. Prioritized Improvement Plan (High / Medium / Low)
   8. Future Interview Prediction (Likely struggle areas & anticipated questions)
   9. 10 Targeted Practice Questions (with difficulty tags)
   10. Final Recommendation (Readiness score & critical next step)
6. **Export Capabilities**: One-click **Download as PDF** and **Copy as Markdown**.
7. **Built-in Fallback Simulation Mode**: Runs seamlessly out-of-the-box even before adding an `ANTHROPIC_API_KEY`, allowing instant testing and evaluation.

---

## 🏗️ Tech Stack & Architecture

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, Canvas-Confetti, HTML2PDF.
- **Backend**: Node.js, Express, Multer (Memory Storage), `pdf-parse`, `mammoth`.
- **AI Integration**: Official `@anthropic-ai/sdk` with Claude (`claude-3-5-sonnet-20241022` or configurable in `.env`). Full conversation history is maintained and resent with every turn.

```
AI_INTERVIEW_PLATFORM/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── interviewController.js
│   │   │   └── parseController.js
│   │   ├── services/
│   │   │   ├── anthropicService.js
│   │   │   └── parserService.js
│   │   ├── prompts/
│   │   │   └── systemPrompt.js
│   │   ├── routes/
│   │   │   ├── interviewRoutes.js
│   │   │   └── parseRoutes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── package.json
└── README.md
```

---

## 🚀 Quickstart & Setup Guide

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

---

### 2. Install Dependencies

From the project root directory, run:

```bash
# Install root, backend, and frontend dependencies
npm run install:all
```

Or install them individually:
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

---

### 3. Configure the Anthropic API Key

1. Copy the `.env.example` file in the `backend/` directory to `.env`:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Open `backend/.env` and insert your Anthropic API Key:
   ```env
   PORT=5000
   ANTHROPIC_API_KEY=sk-ant-api03-...your_api_key_here...
   ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
   CLIENT_URL=http://localhost:5173
   ```
   *(Note: If no key is provided, the application will automatically run in intelligent Mock/Simulation mode so you can test all features immediately!)*

---

### 4. Run the Application

Start both the backend API server and Vite frontend concurrently with a single command from the root folder:

```bash
npm run dev
```

- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🧪 Testing the User Flows

### Flow 1: Upload Existing Resume (Path A)
1. Click **"Upload Existing Resume"** on the landing page.
2. Select a PDF or DOCX file, or paste your resume text into the text tab.
3. Review the extracted text preview and click **"Confirm & Start Interview"**.
4. The AI interviewer will introduce itself and ask its opening question.
5. Answer questions step-by-step. Use the **"Inspect Resume"** drawer if you need to reference your details.
6. When complete (or by clicking **"Generate Report"**), view the 10-section scorecard and click **"Download PDF"**.

### Flow 2: Build Resume from Scratch (Path B)
1. Click **"Build Resume Step-by-Step"** on the landing page.
2. Fill out the 6-step form (Personal, Education, Repeatable Projects, Experience, Skills, Certifications).
3. Click **"Live Preview"** or **"Compile & Review Resume"**.
4. Confirm the generated profile to jump directly into the role-calibrated technical interview.

---

## 🔒 Security & Privacy

- The Anthropic Claude API key is kept **strictly server-side** in Node.js/Express and is never bundled or exposed to the client browser.
- File uploads are processed in-memory via `multer.memoryStorage()` and are not persisted permanently to disk.

---

## 📄 License
MIT
