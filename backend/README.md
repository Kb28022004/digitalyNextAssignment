# Backend - Task Board API

This is the backend server for the Task Board application.

## 🚀 Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Initialize Database:
   ```bash
   npx prisma migrate dev --name init
   ```

3. Run Server:
   ```bash
   npm run dev
   ```

Server running at: `http://localhost:8000`

## 📂 Structure
- `src/server.ts` - Entry point
- `src/controllers/` - Logic for Auth & Tasks
- `src/middleware/` - Auth protection
- `prisma/schema.prisma` - Database Schema
