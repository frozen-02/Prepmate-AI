<div align="center">

# 🧠 PrepMate AI

### *AI-Powered Interview Preparation Platform for Future Software Engineers*

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express)](https://expressjs.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![OpenRouter](https://img.shields.io/badge/OpenRouter-AI-8B5CF6?style=for-the-badge&logo=openai&logoColor=white)](https://openrouter.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](LICENSE)

---

**PrepMate AI** is a full-stack interview preparation platform that helps computer engineering students crack top product company placements — powered by **AI-driven code evaluation**, **behavioral interview coaching**, **resume analysis**, and **personalized learning roadmaps**.

[✨ Features](#-features) · [🛠 Tech Stack](#-tech-stack) · [🚀 Quick Start](#-quick-start) · [📡 API Reference](#-api-reference) · [🤖 AI Engine](#-ai-engine) · [🚢 Deployment](#-deployment)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 💻 DSA Mock Interview
- **20 Curated Problems** — Across Easy, Medium & Hard difficulty levels
- **Monaco Code Editor** — Full-featured IDE with syntax highlighting for JavaScript, Python, Java & C++
- **Real Code Execution** — Run code against test cases via Judge0 API
- **AI Evaluation** — Correctness score, time/space complexity analysis, code quality rating, and improvement suggestions
- **Attempt Tracking** — Track solved questions with visual progress indicators

</td>
<td width="50%" valign="top">

### 🎤 HR / Behavioral Interview
- **30 Questions** — Across 10 categories (Leadership, Teamwork, Conflict Resolution, etc.)
- **STAR Method Coaching** — AI evaluates Situation, Task, Action & Result structure
- **Voice Input** — Record answers using browser speech-to-text
- **Multi-dimensional Scoring** — Communication, relevance, and STAR method scores
- **Improved Answer Generation** — AI rewrites your answer using proper STAR format

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📄 Resume Analyzer
- **PDF Upload** — Drag-and-drop or click-to-upload with 5 MB limit
- **Skill Extraction** — Automatically identifies technical skills from resume text
- **Role-based Matching** — Match score against target roles (SDE-1, Frontend, Backend, Full Stack, Data Engineer)
- **Gap Analysis** — Identifies missing skills and weaknesses
- **Actionable Suggestions** — Specific tips to improve resume impact

</td>
<td width="50%" valign="top">

### 🗺️ Roadmap Generator
- **Personalized Plans** — Week-by-week learning roadmap based on your profile
- **Configurable Timeline** — Choose 4 to 16+ weeks based on preparation window
- **Curated Resources** — Videos, articles & practice links for each week
- **Milestone Tracking** — Key checkpoints to measure progress
- **Smart Recommendations** — Adapts to current skills and experience level

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Analytics Dashboard
- **Score Trends** — Line charts tracking DSA & HR performance over time
- **Difficulty Breakdown** — Easy / Medium / Hard attempt distribution with average scores
- **Practice Streak** — Consecutive-day tracking to build consistency
- **Recent Activity** — Quick view of last 10 DSA & HR attempts
- **Topic-wise Strength** — Identify strong and weak areas at a glance

</td>
<td width="50%" valign="top">

### 📜 Session History
- **Paginated History** — Browse all past DSA & HR attempts
- **Detailed Feedback Views** — Expand any attempt to see full AI feedback
- **Tab Navigation** — Switch between DSA and HR history
- **Code Snapshots** — Review submitted code for each DSA attempt
- **Performance Metrics** — Score, complexity, and language for every submission

</td>
</tr>
</table>

### 🔐 Security & Infrastructure
- JWT authentication with **bcrypt** password hashing (12 salt rounds)
- **Rate limiting** — 20 auth attempts / 30 AI requests per 15-minute window
- Protected routes with **token-based middleware**
- Input sanitization and **PDF-only file filtering** (Multer)
- **Graceful fallbacks** — Mock code execution & fallback AI responses when APIs are unavailable
- **Configurable interview timer** with pause/resume, warnings & auto-submit

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4 |
| **Routing** | React Router v7 |
| **Code Editor** | Monaco Editor (VS Code engine) |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Backend** | Node.js 18+, Express 4 |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (HS256), bcryptjs |
| **AI Engine** | OpenRouter API (`openrouter/auto`) |
| **Code Execution** | Judge0 CE API (via RapidAPI) |
| **File Uploads** | Multer (memory storage) |
| **PDF Parsing** | pdf-parse |
| **HTTP Client** | Axios |

---

## 🏗 Architecture

```
┌──────────────────┐          ┌──────────────────┐          ┌──────────────┐
│                  │  Axios   │                  │ Mongoose  │              │
│   React + Vite   │────────▶│  Express Server  │─────────▶│   MongoDB    │
│   (Frontend)     │◀────────│   (REST API)     │◀─────────│   (Atlas)    │
│                  │   JSON   │                  │          │              │
└──────────────────┘          └────────┬─────────┘          └──────────────┘
                                       │
                              ┌────────┴────────┐
                              │                 │
                       ┌──────▼──────┐   ┌──────▼──────┐
                       │  OpenRouter │   │   Judge0    │
                       │   AI API    │   │  Code Exec  │
                       │             │   │   API       │
                       │ • DSA eval  │   │ • JS / Py   │
                       │ • HR coach  │   │ • Java / C++│
                       │ • Resume    │   │ • Sandbox   │
                       │ • Roadmap   │   │             │
                       └─────────────┘   └─────────────┘
```

---

## 🗄 Database Models

```
User              — Authentication (name, email, hashed password, avatar)
DSAResult         — Code submissions with AI feedback & execution results
HRResult          — Behavioral answers with STAR method evaluation
ResumeAnalysis    — PDF analysis results with skill extraction & match score
Roadmap           — Generated learning plans with weekly breakdowns
```

---

## 🚀 Quick Start

### Prerequisites

| Requirement | Notes |
|-------------|-------|
| **Node.js** ≥ 18 | [Download](https://nodejs.org) |
| **MongoDB** | Local or [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier) |
| **OpenRouter API Key** | [Get free key](https://openrouter.ai) — **required for AI features** |
| **Judge0 API Key** | [RapidAPI](https://rapidapi.com/judge0-official/api/judge0-ce) — *optional, mock fallback included* |

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/frozen-02/prepmate-ai.git
cd prepmate-ai
```

### 2️⃣ Set Up the Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
# MongoDB
MONGO_URI=mongodb://localhost:27017/prepmate-ai

# JWT Secret (generate: openssl rand -base64 64)
JWT_SECRET=your_jwt_secret_key

# OpenRouter — get from openrouter.ai/keys
OPENROUTER_API_KEY=your_openrouter_api_key

# Judge0 — optional (mock execution works without it)
JUDGE0_API_KEY=your_judge0_rapidapi_key

# Server Port (5001 recommended — macOS AirPlay uses 5000)
PORT=5001
```

```bash
npm run seed        # verify question data loads correctly
npm run dev         # starts on http://localhost:5001
```

### 3️⃣ Set Up the Frontend

```bash
cd ../frontend
npm install
npm run dev         # starts on http://localhost:5173
```

### 4️⃣ Open the App

| URL | Purpose |
|-----|---------|
| `http://localhost:5173` | Frontend app |
| `http://localhost:5001/api/health` | API health check |

> **Tip:** Register a new account on the signup page to get started. No email verification required.

---

## 📡 API Reference

**Base URL:** `http://localhost:5001/api`

<details>
<summary><strong>🔐 Auth</strong></summary>

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | — | Create account (name, email, password) |
| POST | `/auth/login` | — | Login, returns JWT token |
| GET | `/auth/me` | ✅ | Get current authenticated user |

> Auth endpoints are rate-limited to **20 requests per 15 minutes**.

</details>

<details>
<summary><strong>💻 DSA Interview</strong></summary>

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/dsa/questions` | ✅ | List all 20 DSA questions |
| GET | `/dsa/questions/:id` | ✅ | Get single question with test cases |
| POST | `/dsa/run` | ✅ | Execute code via Judge0 (no evaluation) |
| POST | `/dsa/submit` | ✅ | Submit & evaluate solution with AI |

> Submit endpoint is rate-limited to **30 AI requests per 15 minutes**.

</details>

<details>
<summary><strong>🎤 HR Interview</strong></summary>

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/hr/questions` | ✅ | List all 30 HR questions by category |
| POST | `/hr/evaluate` | ✅ | Evaluate behavioral answer with STAR feedback |

</details>

<details>
<summary><strong>📄 Resume</strong></summary>

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/resume/analyze` | ✅ | Upload PDF resume + target role for AI analysis |

> Accepts `multipart/form-data` with PDF file (max 5 MB).

</details>

<details>
<summary><strong>🗺️ Roadmap</strong></summary>

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/roadmap/generate` | ✅ | Generate personalized learning roadmap |

</details>

<details>
<summary><strong>📊 Analytics & History</strong></summary>

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/analytics/summary` | ✅ | Full dashboard analytics (scores, streaks, trends) |
| GET | `/history/dsa` | ✅ | Paginated DSA attempt history |
| GET | `/history/dsa/:id` | ✅ | Single DSA result with full feedback |
| GET | `/history/hr` | ✅ | Paginated HR attempt history |
| GET | `/history/hr/:id` | ✅ | Single HR result with full feedback |

</details>

---

## 🗂 Project Structure

```
prepmate-ai/
├── backend/                            # Node.js + Express API
│   ├── server.js                       # Entry point, middleware, route mounting
│   ├── controllers/
│   │   ├── authController.js           # Register, login, get current user
│   │   ├── dsaController.js            # DSA question listing, run, submit
│   │   ├── hrController.js             # HR question listing, evaluate
│   │   ├── resumeController.js         # Resume upload & analysis
│   │   ├── roadmapController.js        # Roadmap generation
│   │   ├── analyticsController.js      # Dashboard analytics
│   │   └── historyController.js        # Attempt history (DSA + HR)
│   ├── services/
│   │   ├── authService.js              # User creation & authentication
│   │   ├── dsaService.js               # Code evaluation with AI + Judge0
│   │   ├── hrService.js                # STAR method AI evaluation
│   │   ├── resumeService.js            # PDF parsing + AI analysis
│   │   ├── roadmapService.js           # AI-generated learning plans
│   │   ├── analyticsService.js         # Score aggregation, streaks, trends
│   │   └── historyService.js           # Paginated result queries
│   ├── models/
│   │   ├── User.js                     # Auth schema (bcrypt pre-save hook)
│   │   ├── DSAResult.js                # Code submission + AI feedback
│   │   ├── HRResult.js                 # HR answer + STAR evaluation
│   │   ├── ResumeAnalysis.js           # Resume analysis results
│   │   └── Roadmap.js                  # Generated learning roadmaps
│   ├── middleware/
│   │   ├── auth.js                     # JWT verification guard
│   │   ├── rateLimiter.js              # Auth + AI rate limiting
│   │   └── upload.js                   # Multer PDF upload (5 MB max)
│   ├── utils/
│   │   ├── ai.js                       # OpenRouter API client
│   │   ├── judge0.js                   # Judge0 code execution + mock fallback
│   │   ├── jwt.js                      # Token generation helper
│   │   └── sanitize.js                 # Input sanitization
│   ├── routes/                         # 7 Express route files
│   └── data/
│       ├── questions.js                # 20 DSA problems (Easy → Hard)
│       ├── hrQuestions.js              # 30 HR questions across 10 categories
│       └── seed.js                     # Data verification script
│
└── frontend/                           # React + Vite SPA
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx                     # Router with protected routes
        ├── main.jsx                    # React DOM entry
        ├── index.css                   # Tailwind CSS imports
        ├── pages/
        │   ├── Login.jsx               # Login with split layout
        │   ├── Signup.jsx              # Registration page
        │   ├── Dashboard.jsx           # Analytics overview with charts
        │   ├── DSAPage.jsx             # 3-panel interview (questions + editor + feedback)
        │   ├── HRPage.jsx              # Category-based HR interview with voice input
        │   ├── ResumePage.jsx          # PDF upload + circular match score
        │   ├── RoadmapPage.jsx         # Visual week-by-week timeline
        │   ├── HistoryPage.jsx         # Tabbed attempt history with modals
        │   └── NotFound.jsx            # 404 page
        ├── components/
        │   ├── CodeEditor.jsx          # Monaco Editor wrapper
        │   ├── InterviewTimer.jsx      # Countdown timer with pause/resume
        │   ├── layout/                 # App shell, sidebar, header
        │   └── ui/                     # Reusable UI primitives
        ├── context/
        │   ├── AuthContext.jsx         # JWT auth state provider
        │   └── ToastContext.jsx        # Notification toast provider
        ├── api/                        # Axios API client
        └── constants/                  # Shared constants
```

---

## 🤖 AI Engine

PrepMate AI uses the **OpenRouter API** (`openrouter/auto` model) for all AI-powered features. Each feature sends structured prompts and expects JSON responses.

| Feature | What AI Does | Fallback |
|---------|-------------|----------|
| **DSA Evaluation** | Scores correctness (0–100), analyzes time/space complexity, rates code quality, suggests improvements | Error thrown (no silent fallback) |
| **HR Evaluation** | Scores communication, relevance & STAR method usage, rewrites answer using proper STAR format | Error thrown (no silent fallback) |
| **Resume Analysis** | Extracts skills, identifies gaps vs. target role, generates match score (0–100) & suggestions | Rule-based skill matching with keyword extraction |
| **Roadmap Generation** | Creates week-by-week plan with topics, resources, goals & estimated hours | Template-based roadmap with curated links |

### Code Execution (Judge0)

| Language | Judge0 ID | Mock Fallback |
|----------|-----------|---------------|
| JavaScript | 63 | ✅ Sandboxed `new Function()` execution |
| Python | 71 | ✅ Mock output message |
| Java | 62 | ✅ Mock output message |
| C++ | 54 | ✅ Mock output message |

> 🛡️ If the Judge0 API key is not configured or the API is unreachable, the system automatically falls back to mock execution — the app remains fully functional.

---

## 📋 Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Random string for JWT signing |
| `OPENROUTER_API_KEY` | ✅ | OpenRouter API key for AI features |
| `JUDGE0_API_KEY` | Optional | RapidAPI key for Judge0 code execution |
| `PORT` | Optional | Server port (default: `5001`) |

> **Dev tip:** Judge0 is gracefully bypassed if not configured — mock execution kicks in automatically. OpenRouter is required for AI features to work.

---

## 🚢 Deployment

### Frontend → Vercel / Netlify

```bash
cd frontend
npm run build          # produces dist/
```

Set environment variable in your hosting dashboard:
```
VITE_API_URL=https://your-api-url.com
```

### Backend → Render / Railway

```bash
cd backend
npm start              # production start
```

**Production checklist:**

- [x] Set all environment variables on your hosting provider
- [x] Use MongoDB Atlas URI for `MONGO_URI`
- [x] Add CORS origin for your frontend URL in `server.js`
- [x] Ensure `OPENROUTER_API_KEY` is set for AI features

---

## 🧪 Scripts

```bash
# ── Backend ──────────────────────────────────────
cd backend
npm run dev                                          # nodemon hot-reload
npm start                                            # production start
npm run seed                                         # verify question data

# ── Frontend ─────────────────────────────────────
cd frontend
npm run dev                                          # Vite HMR dev server
npm run build                                        # production build → dist/
npm run preview                                      # preview production build
npm run lint                                         # lint with oxlint
```

---

## 🙌 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ to help engineers ace their interviews**

*PrepMate AI — Your AI-Powered Interview Coach*

Created & maintained by [**@frozen-02**](https://github.com/frozen-02)

</div>
