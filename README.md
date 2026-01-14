# ai-based-summarizer
📚 AI-Powered Knowledge Hub

An AI-powered full-stack web application where users can securely create, manage, and summarize articles using Google Gemini AI.
The platform supports authentication, role-based access (admin/user), and provides intelligent article summarization.
The entire system is containerized using Docker for easy setup and deployment.

🚀 Features

🔐 JWT Authentication (Register / Login)

👥 Role-based access (Admin / User)

📝 Create, Read, Update, Delete (CRUD) articles

🧠 AI-powered article summarization using Gemini

📦 MongoDB database integration

⚡ RESTful API with Express.js

🌐 Frontend built with React (Vite)

🐳 Fully Dockerized (Backend + Frontend + MongoDB)

🛠 Tech Stack
Frontend

React (Vite)

Axios

Tailwind / CSS

Backend

Node.js

Express.js

MongoDB + Mongoose

JWT Authentication

Google Gemini AI SDK

DevOps

Docker

Docker Compose

📁 Project Structure
ai-knowledge-hub/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── config/
│   ├── Dockerfile
│   └── .env
│
├── frontend/
│   ├── src/
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md

⚙️ Environment Variables

Create a file:

backend/.env


Add:

PORT=5000
MONGO_URI=mongodb://knowledgehub-mongo:27017/NewPro1
GEMINI_API_KEY=your_gemini_api_key_here
JWT_SECRET=your_secret_key


⚠️ Never upload .env to GitHub.

▶️ Running the Project with Docker (Recommended)

From the project root:

docker compose up --build


Then open:

Frontend → http://localhost:4173

Backend → http://localhost:5000

▶️ Running Locally (Without Docker)
Backend
cd backend
npm install
npm run dev

Frontend
cd frontend
npm install
npm run dev


Make sure MongoDB is running locally and update .env:

MONGO_URI=mongodb://127.0.0.1:27017/NewPro1

🧠 AI Summarization Flow

User creates an article

Backend sends article content to Gemini AI

Gemini returns a concise summary

Summary is stored in MongoDB and shown to the user

🧪 API Example

Summarize an article

POST /api/articles/:id/summarize
Authorization: Bearer <token>


Response:

{
  "summary": "This article explains how AI-powered knowledge hubs improve learning efficiency..."
}

📦 Docker Commands (Useful)

Check images:

docker images


Check running containers:

docker ps


Stop everything:

docker compose down

🎯 Why This Project

This project demonstrates:

Full-stack development skills

Secure backend design

Real AI integration

Clean architecture

Dockerized production-style setup

It was built as part of an AI-powered full-stack coding challenge.

👨‍💻 Author

Adarsh Kumar Mishra
B.Tech Computer Science & Engineering
Full Stack Developer (MERN, Java, AI-integrated apps)
