# Full Stack Todo Application

A fully functional todo application using React + TypeScript on the frontend and in backend Node.js + TypeScript. in this project have the secure user authentication, complete CRUD operation for todo and error log in mongodb.
---

## Tech Stack

### **Frontend**

* React + TypeScript
* React Router
* Zustand (global state)
* React Query (API data fetching)
* React Hook Form (forms)
* Zod (schema validation)

### **Backend**

* Node.js + TypeScript
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* Custom Logging System

---

##  Project Structure

### **Frontend (`frontend/src/`)**

```
src/
 |-- api/
 │    |-- client.ts
 |-- assets/
 │    |-- react.svg
 |-- components/
 │    |-- ProtectedRoute.tsx
 |-- hooks/
 │    |-- useTodos.ts
 |-- pages/
 │    |-- Login.tsx
 │    |-- Signup.tsx
 │    |-- ResetPassword.tsx
 │    |-- Todos.tsx
 |-- schemas/
 │    |-- todo.ts
 |-- store/
 │    |-- authStore.ts
 |-- App.tsx
 |-- main.tsx
```

### **Backend (`backend/src/`)**

```
src/
 |-- middleware/
 │    |-- auth.ts
 |-- models/
 │    |-- Log.ts
 │    |-- Todo.ts
 │    |-- User.ts
 |-- routes/
 │    |-- auth.ts
 │    |-- todos.ts
 |-- index.ts
```

---

## Features

###  **User Authentication**

* Signup
* Login
* Reset Password
* JWT-based authentication
* Protected routes on both backend & frontend

### **Todo Management**

* Create Todo
* Update Todo
* List Todos
* Delete Todo
* Mark as Completed / Not Completed

### Backend Requirements Implemented

* Full error handling in all routes
* All errors logged into MongoDB (`logs` collection)
* MongoDB Atlas database

### Frontend Requirements Implemented

* Routing using React Router
* Zustand for global auth state
* React Query + Zod schemas for fetching/data validation
* React Hook Form for form handling
* Protected routes

---

## Setup Instructions

### **1. Clone the Repository**

```
git clone https://github.com/kaushalji451/IntelliSQRAssissment.git
cd todo-app
```

### **2. Setup Backend**

```
cd backend
pnpm install
```

Rename `.env.example` to `.env` and fill:

```
MONGO_URI=your_mongo_atlas_url
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
```

Run the backend:

```
pnpm run dev
```

### **3. Setup Frontend**

```
cd frontend
pnpm install
pnpm run dev
```

---

##  API Endpoints

### **Auth Routes** (`/api/auth`)

| Method | Route            | Description            |
| ------ | ---------------- | ---------------------- |
| POST   | /signup          | Create account         |
| POST   | /login           | Login user             |
| POST   | /reset-password  | Reset password         |

### **Todo Routes** (`/api/todos`)

| Method | Route       | Description             |
| ------ | ----------- | ----------------------- |
| GET    | /           | Get all todos           |
| POST   | /           | Create todo             |
| PUT    | /:id        | Update todo             |
| DELETE | /:id        | Remove todo             |
| PATCH  | /:id/toggle | Toggle completed status |

**Thank you for reviewing this assignment!**
