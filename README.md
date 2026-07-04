# PrepMate AI

AI-powered interview preparation platform for computer engineering students targeting top product company placements.

## Features

- **Authentication** — JWT-based register/login with protected routes and persistent sessions
- **DSA Mock Interview** — 20 coding problems with Monaco Editor, Judge0 code execution, and AI evaluation
- **HR/Behavioral Interview** — 30 questions across 10 categories with STAR method feedback and voice input
- **Resume Analyzer** — PDF upload with AI-powered skill gap analysis and match scoring
- **Roadmap Generator** — Personalized week-by-week learning plans with resources and milestones
- **Analytics Dashboard** — Score trends, difficulty breakdown, streak tracking, and recent activity
- **Session History** — Paginated DSA/HR attempt history with detailed feedback views
- **Interview Timer** — Configurable countdown with pause/resume, warnings, and auto-submit

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React (Vite), Tailwind CSS, Monaco Editor, Recharts, Lucide React |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| Auth | JWT + bcryptjs |
| AI | OpenRouter API (mistralai/mistral-7b-instruct:free) |
| Code Execution | Judge0 API |

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   React     │────▶│   Express    │────▶│   MongoDB   │
│  Frontend   │     │   Backend    │     │   Database  │
└─────────────┘     └──────┬───────┘     └─────────────┘
                           │
                    ┌──────┴───────┐
                    │              │
              ┌─────▼─────┐  ┌─────▼─────┐
              │ OpenRouter│  │  Judge0   │
              │    AI     │  │   API     │
              └───────────┘  └───────────┘
```

## Project Structure

```
prepmate-ai/
├── backend/
│   ├── server.js
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express route definitions
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── middleware/      # Auth, upload, rate limiting
│   ├── utils/           # AI, Judge0, JWT helpers
│   └── data/            # DSA & HR question banks
└── frontend/
    └── src/
        ├── pages/       # Route pages
        ├── components/  # Reusable UI components
        ├── context/     # Auth & Toast providers
        ├── api/         # Axios API client
        └── constants/   # Shared constants
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- OpenRouter API key ([openrouter.ai](https://openrouter.ai))
- Judge0 API key (optional — mock execution fallback included)

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your credentials
npm install
npm run seed    # Verify question data
npm run dev     # Starts on http://localhost:5001
```

> **Note:** Port 5001 is used by default because macOS AirPlay Receiver often occupies port 5000.

### Frontend

```bash
cd frontend
npm install
npm run dev     # Starts on http://localhost:5173
```

### Environment Variables

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_key
JUDGE0_API_KEY=your_judge0_key
PORT=5001
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/dsa/questions | List DSA questions |
| POST | /api/dsa/run | Execute code via Judge0 |
| POST | /api/dsa/submit | Submit & evaluate solution |
| GET | /api/hr/questions | List HR questions |
| POST | /api/hr/evaluate | Evaluate HR answer |
| POST | /api/resume/analyze | Analyze PDF resume |
| POST | /api/roadmap/generate | Generate learning roadmap |
| GET | /api/analytics/summary | Dashboard analytics |
| GET | /api/history/dsa | DSA attempt history |
| GET | /api/history/hr | HR attempt history |

## Screenshots

The application includes:
- Professional login/signup pages with split layout
- 3-panel DSA interview with question list, Monaco editor, and AI feedback
- HR interview with category navigation, voice input, and STAR breakdown
- Resume analyzer with circular match score and skill tags
- Visual week-by-week roadmap timeline
- Analytics dashboard with Recharts line/bar charts
- Paginated history with detail modals

## License

MIT
