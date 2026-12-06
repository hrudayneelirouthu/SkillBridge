# SkillBridge – Job Portal & Career Platform

SkillBridge is a full-stack web application that connects students with recruiters. Students can explore job opportunities, apply for jobs, and track application progress. Recruiters can post jobs and manage student applications.

## Features

### Student
- Student registration and login
- Browse available jobs
- Search jobs
- Apply for jobs with a cover letter
- View total applications
- Track application status

### Recruiter
- Recruiter registration and login
- Post new jobs
- View posted jobs
- Edit job details
- Close and reopen job postings
- Delete jobs when no applications exist
- View student applications
- Update application status

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Project Structure

```text
SKILLBRIDGE PROJECT/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── frontend/
│   └── src/
│       ├── pages/
│       ├── components/
│       └── App.jsx
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/skillbridge
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed by Vite, usually:

`http://localhost:5173`

## Application Status

- Applied
- Under Review
- Shortlisted
- Rejected

## Project Goal

To provide a simple platform that helps students discover job opportunities and enables recruiters to manage recruitment activities efficiently.

## Developed By

SkillBridge Project Team
