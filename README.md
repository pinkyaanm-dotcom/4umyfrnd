# 4U MY FRND
**Your AI Learning Friend – Learn, Explore, Code & Grow.**

An AI-powered educational platform specially designed for **Diploma Artificial Intelligence** students, with every concept explained in **very simple English**.

## Project Structure
- `frontend/` – React + Vite + Tailwind CSS + React Router + Axios
- `backend/` – Node.js + Express + MongoDB (Mongoose) + JWT Auth
- `ai-service/` – Python + Flask + Google Gemini API + Isolated Python Code Runner

## Prerequisites
1. **Node.js (v18+)** & **npm** – [Download Node.js](https://nodejs.org/)
2. **Python (3.10+)** – [Download Python](https://www.python.org/)
3. **MongoDB** (Local Community Server or MongoDB Atlas URI)
4. **Google Gemini API Key** – Get one from [Google AI Studio](https://aistudio.google.com/)

## Setup & Installation

### 1. Environment Variables
Copy `.env.example` values into:
- `backend/.env` (`PORT=5000`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL=http://localhost:5173`)
- `ai-service/.env` (`FLASK_PORT=5001`, `GEMINI_API_KEY=your_key_here`, `ALLOWED_ORIGINS=http://localhost:5173`)

### 2. Start the Node.js Express Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Start the Python Flask AI Service
```bash
cd ai-service
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### 4. Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser!
