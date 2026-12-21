# AI-Powered Resume Analyser

An AI-powered web application that analyses resumes against job descriptions, evaluates ATS compatibility, identifies skill gaps, and provides actionable recommendations to improve job applications.

## 🚀 Live Demo

**Frontend:** https://ai-resume-analyser-woad.vercel.app

**Backend:** https://ai-resume-analyser-tg33.onrender.com

## 📌 Project Overview

AI-Powered Resume Analyser helps job seekers understand how well their resumes match specific job requirements.

Users can upload resumes in PDF format or paste resume text along with a job description. The application uses Groq AI with the **OpenAI GPT-OSS 120B model** to generate detailed resume analysis and improvement suggestions.

## ✨ Features

- **Resume Match Score:** Calculates a match score between the resume and job description (0–100).
- **ATS Resume Quality Score:** Evaluates resume quality across multiple criteria.
- **Matched Skills:** Identifies skills matching job requirements.
- **Missing Skills:** Highlights skills that need improvement.
- **AI-Powered Suggestions:** Provides actionable resume improvement recommendations.
- **Hiring Chance Indicator:** Displays an estimated hiring chance.
- **User Authentication:** Signup and login using JWT authentication.
- **Analysis History:** Stores previous analyses in PostgreSQL.
- **Downloadable Report:** Download the resume analysis report.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| AI Provider | Groq API |
| AI Model | OpenAI GPT-OSS 120B (`openai/gpt-oss-120b`) |
| Authentication | JWT, bcryptjs |
| PDF Processing | pdf-parse |
| HTTP Client | Axios |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

1. User uploads a resume or enters resume text.
2. Frontend sends the resume and job description to the backend.
3. Backend extracts resume content using PDF processing.
4. Groq API processes the analysis using OpenAI GPT-OSS 120B.
5. AI generates resume match results and ATS quality evaluation.
6. Backend returns the analysis results to the frontend.
7. PostgreSQL stores analysis history.
8. Users can view results and download reports.

## 📂 Project Structure

```text
AI-Resume-Analyser/
│
├── backend/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── Auth.js
│   │   ├── LandingPage.js
│   │   └── ...
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/aniket-2929/ai-resume-analyser.git
cd ai-resume-analyser
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=your_generated_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000`.

Backend runs at `http://localhost:5000`.

## 🔐 Environment Variables

- `PORT` – Backend server port.
- `DATABASE_URL` – PostgreSQL database connection string.
- `GROQ_API_KEY` – Groq API key.
- `JWT_SECRET` – Secret used for JWT authentication.

**Important:** Never upload your `.env` file or expose API keys, database credentials, or JWT secrets on GitHub.

## 🌐 Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | PostgreSQL (Aiven) |

## 🎯 Project Objective

The objective of this project is to simplify resume evaluation using Artificial Intelligence and help job seekers identify skill gaps, improve ATS compatibility, and prepare stronger job applications.

## 👨‍💻 Author

**Aniket Raj**

B.Tech – Information Technology

GitHub: [aniket-2929](https://github.com/aniket-2929)
