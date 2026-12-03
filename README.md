# Lab 4: Secure Connect and Communication Platform

**Course:** Web Dev III (Unit - 4)  
**Tech Stack:** Node.js, Express.js, MongoDB (Mongoose), JWT (`jsonwebtoken`), `bcrypt`, `dotenv`, `Socket.IO`, Node.js `EventEmitter`

---

## Project Overview

The **Secure Connect and Communication Platform** is a backend and real-time communication application built from scratch without pre-built authentication or chat frameworks. It implements:
- User Registration & Login with password hashing (`bcrypt`)
- Stateless authentication using JSON Web Tokens (`JWT`)
- Protected Routes & Role-Based Access Control (`RBAC`)
- Personal Notes CRUD API (`POST`, `GET`, `PUT`, `DELETE`)
- Real-Time room-based chat using `Socket.IO`
- Event-driven logging using Node.js `EventEmitter`
- Environment variable management using `dotenv`

---

## Folder Structure

```text
secure_connect_lab/
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── Note.js
│   └── User.js
├── public/
│   └── index.html
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
├── utils/
│   └── eventLogger.js
├── .env
├── package.json
├── README.md
└── server.js
```

---

## Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install express mongoose jsonwebtoken bcrypt dotenv socket.io
   ```

2. **Configure `.env` file in the root directory:**
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=supersecretkey123
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

---

## API Endpoints & Expected Outputs

### 1. User Signup & Login (`Fig 1`)

#### **POST** `/api/auth/signup`
* **Request Body:**
  ```json
  {
    "username": "victor",
    "email": "victor@example.com",
    "password": "123456"
  }
  ```
* **Expected Response (`201 Created`):**
  ```json
  {
    "message": "User registered",
    "id": "f7cbca9b1af2a98e4bf03131",
    "username": "victor",
    "email": "victor@example.com"
  }
  ```

#### **POST** `/api/auth/login`
* **Request Body:**
  ```json
  {
    "email": "victor@example.com",
    "password": "123456"
  }
  ```
* **Expected Response (`200 OK`):**
  Returns a signed JWT token for accessing protected routes.



---

### 2. Protected Notes API (`Fig 2`)

#### **GET** `/api/notes` *(Without Token)*
* **Expected Response (`403 Forbidden`):**
  ```json
  {
    "message": "No token provided"
  }
  ```

#### **POST** `/api/notes` *(With Valid JWT Token)*
* **Request Body:**
  ```json
  {
    "title": "My First Note",
    "content": "This is my first note of web dev -III"
  }
  ```
* **Expected Response (`201 Created`):**
  ```json
  {
    "_id": "b58b58fcc962dd6f6adebd3b",
    "title": "My First Note",
    "content": "This is my first note of web dev -III",
    "owner": "f7cbca9b1af2a98e4bf03131",
    "createdAt": "2026-07-10T10:02:50.134Z",
    "updatedAt": "2026-07-10T10:02:50.135Z"
  }
  ```

#### **GET** `/api/notes` *(With Valid JWT Token)*
* **Expected Response (`200 OK`):**
  ```json
  [
    {
      "_id": "b58b58fcc962dd6f6adebd3b",
      "title": "My First Note",
      "content": "This is my first note of web dev -III",
      "owner": "f7cbca9b1af2a98e4bf03131",
      "createdAt": "2026-07-10T10:02:50.134Z",
      "updatedAt": "2026-07-10T10:02:50.135Z"
    },
    {
      "_id": "ed96b387a3ba4f2f77a492a7",
      "title": "My Second Note",
      "content": "This is my second note of web dev -III",
      "owner": "f7cbca9b1af2a98e4bf03131",
      "createdAt": "2026-07-10T10:05:35.111Z",
      "updatedAt": "2026-07-10T10:05:35.111Z"
    }
  ]
  ```



---

### 3. Real-Time Chat via Socket.IO (`Fig 3`)

Open `http://localhost:5000` in two browser tabs to connect users to the `general` room and exchange messages in real time.

* **Expected Server Console Output:**
  ```text
  $ node server.js
  [server] listening on http://localhost:5000
  User connected: sK92_xT31Qp
  sK92_xT31Qp joined room general
  User connected: pL04_vB88Rk
  pL04_vB88Rk joined room general

  [general] Aditi: Hey team, backend is ready
  [general] Rohan: Testing chat now...
  [general] Aditi: Messages arriving in real time
  ```



---

## Concepts Covered
- Authentication & Authorization (`JWT`, `bcrypt`)
- Protected Routes & Role-Based Access Control (`RBAC`)
- Environment Variable Management (`dotenv`)
- Real-Time Bidirectional Communication (`WebSockets` / `Socket.IO`)
- Event-Driven Architecture (`EventEmitter`)