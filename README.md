# To-Do App Backend

This is a full-stack React To-Do List application. It provides user authentication and secure task management using Node.js, Express, MongoDB Atlas, JWT, and bcrypt. A user will register and log into the application. The user can add/edit/remove and read tasks. The database is deployed on MongoDB Atlas on the cloud. 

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
2. There are two folders, backend & frontend.
3. In the backend folder: 

- Install dependencies:
   ```bash
   npm install
   ```
- Run application (dev)
   ```bash
   npm run dev
   ```
- Run application
   ```bash
   npm run start
   ```

4. Front end:
- Install dependencies:
   ```bash
   npm install
   ```
- Run application (dev)
   ```bash
   npm run dev
   ```
- App runs on: 
   ```bash
   http://localhost:5173

## Demo

The app is live on render here: (register, or use email: demo@gmail.com & password: demo)

[TO-DO-APP Live](https://to-do-app-6p08.onrender.com)