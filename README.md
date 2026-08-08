# Task Management System

A full-stack task management application built as a technical assessment project.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | NestJS, TypeScript |
| Database | MySQL |

## Project Structure

```
task-management-system/
├── frontend/          # Next.js application (port 3000)
├── backend/           # NestJS API server (port 3001)
├── documentation/     # Project documentation
└── README.md
```

## Getting Started

### Prerequisites

- Node.js v18+ 
- MySQL 8.0+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-system
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Set up MySQL database**
   - Create a database named `task_management`
   - Update the database credentials in `backend/.env`

5. **Start the development servers**

   Frontend (Terminal 1):
   ```bash
   cd frontend
   npm run dev
   ```

   Backend (Terminal 2):
   ```bash
   cd backend
   npm run start:dev
   ```

6. **Open in browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001/api

## Features

> TODO: Will be updated as features are implemented based on the Figma design.

## License

This project is part of a technical assessment.
