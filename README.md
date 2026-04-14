# Role-Based Access Control (RBAC) System

A full-stack application demonstrating secure authentication and authorization using **Java Spring Boot** (Backend) and **React** (Frontend).

## 🚀 Overview
This project implements a session-based authentication flow where users are granted specific UI access and API permissions based on their roles (`ADMIN` or `USER`).

### Key Features
- **Frontend**: Built with Vite, React, Material UI, and Bootstrap.
- **Backend**: Built with Java Spring Boot and Spring Security.
- **Authentication**: JWT (JSON Web Token) with automated token attachment via Axios interceptors.
- **RBAC**: 
  - **ADMIN**: Access to System Dashboard and User Profiles.
  - **USER**: Access to personal profile only.
  - **Protected Routes**: Prevent unauthorized manual URL navigation.

## 🛠️ Tech Stack
- **Backend**: Java 17, Spring Boot 4.x, Spring Security, JJWT.
- **Frontend**: React 19, Vite, Material UI (MUI), Bootstrap 5, Axios, React Router.

## 📁 Project Structure
```text
RoleBaseAutorization/
├── frontend/                # React Vite Frontend
│   ├── src/
│   │   ├── components/      # UI Dashboards & Protection Guards
│   │   ├── api.js           # Centralized Axios with JWT Interceptors
│   │   └── App.jsx          # Routing Logic
├── src/main/java/com/       # Java Spring Boot Backend
│   ├── config/              # Security, JWT Filter & Utilities
│   ├── controller/          # REST Endpoints
│   ├── dto/                 # Data Transfer Objects (Login/Auth)
│   └── RoleBaseAutorizationApplication.java
└── build.gradle             # Backend Dependencies
```

## 🔑 Credentials for Testing
| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **User** | `user` | `user123` |

## ⚙️ Setup & Running

### 1. Backend
Navigate to the root directory and run:
```bash
./gradlew bootRun
```
*The backend runs on http://localhost:8080*

### 2. Frontend
Navigate to the `frontend` directory and run:
```bash
cd frontend
npm install
npm run dev
```
*The frontend runs on http://localhost:5173 (or 5174 if the port is busy)*

---
Developed as part of the RBAC Integration Experiment.
