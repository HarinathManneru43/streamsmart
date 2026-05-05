# StreamSmart Application Implementation Plan

This document outlines the architecture, design, and step-by-step plan for building the **StreamSmart** application.

## Goal Description

Build a fully functional, production-level web application called "StreamSmart" – a content recommendation platform (similar to a simplified Netflix) featuring a React.js + Tailwind CSS frontend, a Node.js + Express.js backend, and a MySQL relational database. The application will include secure user authentication, a robust search engine, an intelligent recommendation system, and a modern, responsive UI.

> [!IMPORTANT]
> **User Review Required**
> Please review this plan to confirm the database schema, the proposed folder structure, and the overall tech stack approach. Let me know if you would like any changes before we begin building.

## Architecture Overview

- **Frontend**: React.js (using Vite for fast bundling), Tailwind CSS for styling, React Router for navigation, and Axios for API requests.
- **Backend**: Node.js with Express.js, using standard RESTful principles.
- **Database**: MySQL, utilizing the `mysql2` package for connection pooling and promises.
- **Authentication**: JWT (JSON Web Tokens) and bcrypt for password hashing.

## Proposed Folder Structure

```
c:/Users/manne/NETFLEX/
├── backend/
│   ├── src/
│   │   ├── config/        # Database and environment configurations
│   │   ├── controllers/   # Request handling logic
│   │   ├── middleware/    # Auth verification, error handling
│   │   ├── routes/        # Express route definitions
│   │   └── index.js       # Entry point for backend server
│   ├── .env               # Backend environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/        # Static assets
│   │   ├── components/    # Reusable UI components (Navbar, MovieCard, etc.)
│   │   ├── context/       # React Context (AuthContext)
│   │   ├── pages/         # Page components (Home, Login, Profile, etc.)
│   │   ├── services/      # Axios API configuration
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
└── db/
    └── schema.sql         # SQL script to initialize DB and seed data
```

## Database Schema (MySQL)

### 1. `users` Table
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `name` (VARCHAR)
- `email` (VARCHAR, UNIQUE)
- `password` (VARCHAR, hashed)
- `role` (ENUM('user', 'admin'), DEFAULT 'user')
- `created_at` (TIMESTAMP)

### 2. `movies` Table
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `title` (VARCHAR)
- `description` (TEXT)
- `genre` (VARCHAR)
- `rating` (DECIMAL)
- `release_year` (INT)
- `thumbnail_url` (VARCHAR)
- `views` (INT, DEFAULT 0) - For popularity tracking
- `created_at` (TIMESTAMP)

### 3. `watch_history` Table
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `user_id` (INT, FOREIGN KEY referencing `users(id)`)
- `movie_id` (INT, FOREIGN KEY referencing `movies(id)`)
- `watched_at` (TIMESTAMP)

### 4. `favorites` Table
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `user_id` (INT, FOREIGN KEY referencing `users(id)`)
- `movie_id` (INT, FOREIGN KEY referencing `movies(id)`)

> [!TIP]
> Indexes will be created on `movies.title`, `movies.genre`, and `movies.rating` to optimize the search and recommendation queries.

## API Endpoints Design

- **Auth**
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `GET /api/auth/me` (Protected)
- **Movies**
  - `GET /api/movies` (Pagination, Filter by genre/year/rating)
  - `GET /api/movies/:id`
  - `POST /api/movies` (Admin only)
  - `PUT /api/movies/:id` (Admin only)
  - `DELETE /api/movies/:id` (Admin only)
- **Search & Recommendations**
  - `GET /api/search?q=query`
  - `GET /api/recommendations` (Protected, uses user history and popularity)
- **User Activity**
  - `POST /api/user/history` (Add to watch history)
  - `GET /api/user/history`
  - `POST /api/user/favorites` (Toggle favorite)
  - `GET /api/user/favorites`

## Recommendation Engine Logic

The `GET /api/recommendations` endpoint will combine the following strategies:
1. **Recently Watched Genres**: Find the user's most frequently watched genres and recommend highly-rated movies in those genres.
2. **Trending/Popular**: Fallback or supplement with movies that have the highest `views` and `rating` overall.
3. **Because You Watched**: Simple collaborative filtering (e.g., if you watched X, here are other movies with the exact same genre/release era).

## Execution Phases

1. **Phase 1: Setup & Database**
   - Initialize backend and frontend projects.
   - Set up the MySQL database, write `schema.sql`, and populate sample movies.
2. **Phase 2: Backend Development**
   - Implement the Express server, DB connection, and Auth logic.
   - Implement Movie CRUD, Search, and Recommendation algorithms.
3. **Phase 3: Frontend Foundations**
   - Setup React Router, Tailwind configuration (Dark theme Netflix style), and Auth Context.
4. **Phase 4: Frontend UI Construction**
   - Build Home (Trending, Recommended, Genres), Navbar, Search Bar (with debounce), Movie Cards.
   - Build Auth pages, Movie Details page, and Profile page.
5. **Phase 5: Integration & Polish**
   - Connect frontend to backend APIs.
   - Ensure responsive design, smooth hover animations, and graceful error handling.

## Verification Plan

- [ ] Ensure all API endpoints work seamlessly via Postman/frontend.
- [ ] Verify JWT authentication persists correctly in the frontend.
- [ ] Validate search functionality accurately returns matching titles/genres.
- [ ] Check if the recommendation engine provides relevant content based on history.
- [ ] Run the full application locally using `npm run dev` for frontend and backend simultaneously.
