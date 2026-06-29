# Task Management Application

A full-stack Task Management application that allows users to register, log in, and manage their personal tasks. The application uses JWT authentication to secure API endpoints and provides features for creating, updating, deleting, and organizing tasks.

---

## Features

* User registration and login
* JWT-based authentication
* Refresh Token authentication
* Create, edit, and delete tasks
* Mark tasks as completed
* Filter tasks by status and priority
* Search tasks by title
* Set task priority and deadline
* Responsive user interface

---

## Tech Stack

### Frontend

* Next.js
* React
* Node.js
* Tailwind CSS
* HTML
* TypeScript
* Axios

### Backend

* Spring Boot
* Spring Security
* Spring Data JPA
* REST API
* JWT Authentication

### Database

* PostgreSQL

---

## Project Structure

```
task-management/
│
├── frontend/      # Next.js application
└── src/main/java       # Spring Boot REST API
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-management.git
cd task-management
```

---

### 2. Backend Setup

Configure the PostgreSQL database in `application.properties`.

Example:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/appdb
spring.datasource.username=postgres
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

Run the backend:

```bash
./mvnw spring-boot:run
```

or

```bash
mvn spring-boot:run
```

The backend runs on:

```
http://localhost:8081
```

---

### 3. Frontend Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend runs on:

```
http://localhost:3000
```

---

## API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/auth/register` | Register a new user |
| POST   | `/auth/login`    | Login               |

### Tasks

| Method | Endpoint                 | Description        |
| ------ | ------------------------ | ------------------ |
| GET    | `/api/tasks`             | Get all tasks      |
| POST   | `/api/tasks`             | Create a task      |
| PUT    | `/api/tasks/{id}`        | Update a task      |
| PATCH  | `/api/tasks/{id}/status` | Update task status |
| DELETE | `/api/tasks/{id}`        | Delete a task      |

---

## Authentication

The application uses JSON Web Tokens (JWT).

After a successful login:

* the backend generates an Access Token
* the frontend stores the token
* every protected request includes
* generation of Refresh Token after expiry of Access Token

```
Authorization: Bearer <access_token>
```

---

## Future Improvements

* User profile page
* Dark mode
* Task categories
* File attachments
* Drag & Drop task board
* Pagination
* Email verification

---

## Author

Created by Artem Kyryllov.
