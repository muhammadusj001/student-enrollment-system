# Student Enrollment System

Full-stack student enrollment system with an Express/MongoDB backend and a React/Vite frontend.

## Demo Video

https://drive.google.com/file/d/1lbMKWEqufhGqVvfi7gLOLHlRWKzGblTt/view?usp=sharing

## Requirements

- Node.js 18+ (recommended)
- npm 9+
- MongoDB Atlas or local MongoDB

## Project Structure

- backend/ — Express API + MongoDB (Mongoose)
- frontend/ — React app (Vite + Tailwind)

## Backend Setup

1. Open terminal in the backend folder:

	- Path: backend/

2. Install dependencies:

	- npm install

3. Create or update backend/.env with your MongoDB connection string:

	- MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

4. Run the server:

	- npm start

	The server runs on http://localhost:5000

### Backend Scripts

- npm start — start server
- npm run dev — start with nodemon

### Backend API

Base URL: http://localhost:5000/api

- GET /students
- POST /students
- PUT /students/:id
- DELETE /students/:id

## Frontend Setup

1. Open terminal in the frontend folder:

	- Path: frontend/

2. Install dependencies:

	- npm install

3. Run the app:

	- npm run dev

	The app runs on http://localhost:5173

### Frontend Scripts

- npm run dev — start Vite dev server
- npm run build — production build
- npm run preview — preview production build
- npm run lint — lint

## End-to-End Run (Local)

1. Start backend in one terminal:

	- cd backend
	- npm start

2. Start frontend in another terminal:

	- cd frontend
	- npm run dev

3. Open the app:

	- http://localhost:5173

## Notes

- Ensure MongoDB connection string is valid and accessible from your network.
- If you change the backend port, update the frontend API base URL accordingly.
