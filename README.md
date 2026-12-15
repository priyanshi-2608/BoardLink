# BoardLink

BoardLink is a web application project built using the MERN stack. This repository contains the frontend, backend API, MongoDB configuration, and Docker-based development environment.

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Security & Code Quality
- Helmet
- CORS
- ESLint
- eslint-plugin-security
- Environment variable validation

### Development Tools
- Docker
- Docker Compose
- Git and GitHub
- Node.js built-in test runner

## Project Structure

```text
BoardLink/
├── frontend/
├── backend/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js 22 or later
- npm
- Git
- Docker Desktop

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/priyanshi-2608/BoardLink.git
cd BoardLink
```

### 2. Environment Configuration

Create a `.env` file inside the `backend` directory using the root `.env.example` as a template.

PowerShell:

```powershell
Copy-Item .env.example backend/.env
```

Update the values if required.

### 3. Run with Docker Compose

Build and start the development environment:

```bash
