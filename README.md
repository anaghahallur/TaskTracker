# Task Tracker MERN App

A full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js), Vite, and Tailwind CSS.

## Prerequisites

- Node.js installed
- MongoDB installed locally (or a MongoDB Atlas connection string)

## How to Run Locally

### 1. Start the Backend Server

Open a new terminal window, navigate to the `server` directory, and run the development server:

```bash
cd server
npm run dev
```

This will start the Express server on `http://localhost:5001`. 
*Note: Make sure your local MongoDB instance is running, or update the `MONGO_URI` in `server/.env` with your Atlas connection string.*

### 2. Start the Frontend Server

Open another terminal window, navigate to the `client` directory, and run the Vite development server:

```bash
cd client
npm run dev
```

This will start the React app on `http://localhost:5173`. You can open this URL in your browser to view the application.

## Environment Variables

### Backend (`server/.env`)
- `PORT`: Port for the Express server (default: 5001)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT authentication
