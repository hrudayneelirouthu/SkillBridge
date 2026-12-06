# SkillBridge – Full Stack Job Portal

SkillBridge is a full-stack job portal that connects students with recruiters. Students can explore job opportunities, apply for jobs, and track their application status. Recruiters can post jobs and manage applications.

## Features

### Student
- Register and login
- Browse and search active job listings
- Apply for jobs with a cover letter
- Track application status
- View application history

### Recruiter
- Recruiter registration and login
- Post new jobs
- Edit and manage posted jobs
- Close and reopen job listings
- View student applications
- Shortlist, reject, and review applications

## Technologies Used

- Frontend: React.js, Vite
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT and bcrypt
- API Testing: Postman
- Version Control: Git and GitHub

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/hrudayneelirouthu/SkillBridge.git
cd SkillBridge
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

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

Open the frontend URL shown in your terminal.

## Project Goal

To provide a simple platform where students can discover career opportunities and recruiters can efficiently manage job postings and applications.

## Developer

Hruday Neelirouthu
