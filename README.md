# Social Media Campaign Management – Frontend

    A modern React-based frontend for managing social media campaigns, posts, expenses, and analytics.
    This application consumes a REST API backend and provides a clean, responsive UI for full CRUD operations and dashboard reporting.

# Overview

    # The frontend is designed to demonstrate:
        . End-to-end CRUD workflows integrated with a live backend
        . Real-time data updates reflected in dashboards
        . Clean component structure and state management
        . Production-ready build and deployment setup

The application is framework-agnostic at the API layer and can work with any REST-compliant backend.

# Core Features

# Campaign Management UI
    . Create, view, update, and delete campaigns
    . Campaign status, budget, and timeline visualization

# Post Management UI
    . Manage posts under campaigns
    . Update post status and scheduling
    . Automatic refresh after CRUD operations

# Expense Tracking UI
    . Add and delete expenses linked to campaigns
    . Real-time spend updates

# Dashboard & Reporting
    . Summary metrics (campaigns, posts, expenses)
    . Campaign-wise spend breakdown
    . UI reflects database changes immediately after CRUD actions

# Tech Stack
    React — Frontend library
    Vite — Build tool and dev server
    TypeScript — Type-safe development
    Tailwind CSS — Utility-first styling
    shadcn/ui — Reusable UI components
    Axios / Fetch — API communication

# Project Structure

    .
    ├── src/
    │   ├── components/        # Reusable UI components
    │   ├── pages/             # Application pages / views
    │   ├── services/          # API service layer
    │   ├── hooks/             # Custom React hooks
    │   ├── types/             # TypeScript types
    │   └── main.tsx           # App entry point
    ├── public/
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.ts
    ├── .env.example
    └── README.md

# Environment Setup
# Prerequisites
    Node.js 18+
    npm or yarn
    Backend API running (local or deployed)

# Installation

    1. Clone Repository
        git clone <repository-url>
        cd <repository-name>
    2. Install Dependencies
        npm install

# Environment Variables
    Create a .env file in the project root:
    VITE_API_BASE_URL=https://your-backend-url/api

# Running Locally
    npm run dev
    
# Build for Production
    npm run build

# Preview production build:
    npm run preview

# Deployment
    The frontend is designed for deployment on modern static hosting platforms such as:
        Vercel
        Netlify
        Cloudflare Pages

# Typical Deployment Steps
    Push code to a public Git repository
    Import repository into hosting platform
    Configure environment variables (VITE_API_BASE_URL)
    Deploy
After deployment, the application serves as the live UI for the backend APIs.

# How to Test (Quick)
    Open the deployed frontend URL
    Create a campaign from the UI
    Add posts and expenses
    Update and delete records
    Navigate to dashboard and verify live data updates

# Purpose of This Project
    This frontend was built as part of a technical evaluation to demonstrate:
        React application architecture
        API-driven UI development
        CRUD workflows
        Data visualization readiness
        Production deployment practices
