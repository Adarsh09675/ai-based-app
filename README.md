<<<<<<< HEAD
# 🧠 AI Knowledge Hub

[![Status](https://img.shields.io/badge/Status-Active-brightgreen)]()
[![Stack](https://img.shields.io/badge/Stack-Node.js%20|%20React%20|%20MongoDB-blue)]()
[![AI](https://img.shields.io/badge/AI-Google%20Gemini-orange)]()
[![RBAC](https://img.shields.io/badge/RBAC-Enterprise--Grade-purple)]()

A premium, full-stack intelligence management system powered by state-of-the-art AI. Synthesize long articles, manage secure knowledge bases, and collaborate with granular role-based access control.

---

## 🖼️ Visual Showcase

### 🔐 Secure Authentication
Experience seamless entry with our high-end, animated authentication flow.
<div align="center">
  <img src="Screenshots/login.png" width="45%" alt="Login Page" />
  <img src="Screenshots/register.png" width="45%" alt="Register Page" />
</div>

### 📊 Intelligent Dashboard
Manage your entire knowledge base from a centralized, semantically optimized library.
![Dashboard View](Screenshots/dashboard.png)

### ✍️ Advanced Editor & AI Synthesis
Create deep-form content and generate instant AI summaries using Google Gemini.
<div align="center">
  <img src="Screenshots/editor.png" width="45%" alt="New Article Editor" />
  <img src="Screenshots/article_view.png" width="45%" alt="Article View with AI Summary" />
</div>

---

## 🌟 Key Features

- **🔐 Data Privacy & Ownership**: Advanced RBAC ensures that regular users can only see and manage their own articles. Admins maintain full visibility and moderation capabilities across the entire platform.
- **✨ AI Synthesis**: One-click article summarization powered by Google Gemini AI (Configurable Model), extracting key insights in seconds.
- **💎 Premium UX**: State-of-the-art dark theme with glassmorphism, fluid animations (Framer Motion), and a responsive layout designed for high-performance interaction.
- **📚 Smart Library**: Efficiently organize intelligence with tags, instant search, and semantically optimized article views.
- **🚀 Scalable Architecture**: Built on a modern Node.js/Express backend and a high-performance Vite/React frontend.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router 7

### Backend
- **Runtime**: Node.js
- **API Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Security**: JWT Authentication, Bcryptjs Password Hashing
- **AI Integration**: Google Generative AI (Gemini Flash)

---

## 📂 Project Architecture

```mermaid
graph TD
    User((User/Admin)) -->|React App| Frontend[Frontend - Vite/React]
    Frontend -->|JWT Auth| Auth[Auth Middleware]
    Auth -->|Authorize| RBAC[RBAC Logic]
    RBAC -->|API Request| Controllers[Controllers]
    Controllers -->|Mongoose| MongoDB[(MongoDB Atlas)]
    Controllers -->|AI Service| Gemini[Gemini AI SDK]
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18 or higher
- **MongoDB**: A running instance (local or Atlas)
- **Gemini API Key**: Obtain from [Google AI Studio](https://aistudio.google.com/)

### Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Adarsh09675/ai-based-app.git
   cd ai-knowledge-hub
   ```

2. **Configure Backend**:
   Navigate to the `backend` directory and create a `.env` file:
   ```bash
   cd backend
   npm install
   ```
   Edit `.env` with the following variables:
   ```env
   MONGO_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_google_gemini_api_key
   GEMINI_MODEL=gemini-2.5-flash # or gemini-1.5-flash
   JWT_SECRET=your_secure_random_string
   PORT=5000
   ```

3. **Run Backend**:
   ```bash
   npm run dev
   ```

4. **Configure & Run Frontend**:
   Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

---

## 🔑 Role Matrix

| Capability | Explorer (User) | Admin |
|------------|-----------------|-------|
| View Articles | ✅ | ✅ |
| Create Articles | ✅ | ✅ |
| Edit Own Articles | ✅ | ✅ |
| Edit Any Article | ❌ | ✅ |
| Delete Own | ✅ | ✅ |
| Delete Any | ❌ | ✅ |
| Run AI Summary | ✅ | ✅ |

---

## 📄 License

This project is licensed under the MIT License.

---
Developed with ❤️ by [Adarsh](https://github.com/Adarsh09675)
=======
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
>>>>>>> e268af7249cd536a114ff02d11b44e78f34e8d64
