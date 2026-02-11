# Task Board Application

A full-stack Task Management application built with **Next.js (Frontend)** and **Node.js/Express (Backend)**.

## Features
- 🔐 **Authentication**: Secure Signup & Login with JWT & HTTP-Only Cookies.
- 📋 **Task Management**: Create, View, Update status (Todo, In Progress, Done).
- 🎨 **Modern UI**: Fully responsive design with Dark Mode, Tailwind CSS, & animations.
- 🛡️ **Protected Routes**: Middleware to secure dashboard access.
- 🔔 **Toast Notifications**: Interactive feedback for user actions.

---

## 🚀 Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites
- Node.js installed (v18+ recommended)
- npm or yarn

---

### 1️⃣ Backend Setup

Navigate to the backend folder:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Set up the database (SQLite):
```bash
npx prisma migrate dev --name init
```

Start the backend server:
```bash
npm run dev
```
> The backend will run on **http://localhost:8000**

---

### 2️⃣ Frontend Setup

Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the frontend application:
```bash
npm run dev
```
> The frontend will run on **http://localhost:3000**

---

## 🛠️ Tech Stack

**Frontend:**
- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Lucide React (Icons)
- TypeScript

**Backend:**
- Node.js & Express
- Prisma ORM (SQLite)
- JSON Web Token (JWT)
- bcryptjs (Password Hashing)
- TypeScript

---

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user & set cookie |
| POST | `/api/auth/logout` | Logout user & clear cookie |
| GET | `/api/tasks` | Get all tasks for logged-in user |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id` | Update task status |

---

## 🧪 Testing the App

1. Open **http://localhost:3000**.
2. Click **Get Started via Signup** to create an account.
3. You will be redirected to **Login**. Enter your credentials.
4. On the **Dashboard**, add tasks and change their status.
5. Click **Logout** to securely end your session.
