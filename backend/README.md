# To-Do App Backend

This is the backend for a full-stack React To-Do List application. It provides user authentication and secure task management using Node.js, Express, MongoDB Atlas, JWT, and bcrypt.

## Features

- User registration
- User login
- JWT-based authentication
- Create, read, update, and delete tasks
- Protected task routes
- Middleware to:
  - allow only usernames ending with `@gmail.com`
  - reject tasks longer than 140 characters
  - reject non-JSON request bodies


## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt
- dotenv
- cors
- nodemon

## How to use

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run application (dev)
   ```bash
   npm run dev
   ```
4. Run application
   ```bash
   npm run start
   ```
5. API Base URL
   ```bash
   http://localhost:5000/api
   ```
6. Register user
   ```bash
   POST /api/auth/register
   ```
7. Login
   ```bash
   POST /api/auth/login
   ```
8. List tasks
   ```bash
   GET /api/tasks
   ```
9. Create task
   ```bash
   POST /api/tasks
   ```
10. Edit task
   ```bash
   PUT /api/tasks/:id
   ```
11. Delete task
   ```bash
   DELETE /api/tasks/:id
   ```