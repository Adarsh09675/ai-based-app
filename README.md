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

- **🔐 Enterprise RBAC**: Granular control with `User` and `Admin` roles. Ownership-based permissions ensure that users can manage their own content while admins oversee the entire ecosystem.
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