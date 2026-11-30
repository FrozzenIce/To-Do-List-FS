 <div align="center">

# ✅ To-Do List — Full Stack

**A full-stack task manager with JWT authentication, categories, priorities and a themeable React dashboard.**

Built with a layered **Express 5 + MySQL** REST API and a **React 19 + Vite** frontend.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

[Features](#-features) •
[Screenshots](#-screenshots) •
[Tech Stack](#-tech-stack) •
[Getting Started](#-getting-started) •
[API Reference](#-api-reference)

<!-- Replace with a GIF or video link once recorded -->
<!-- ![Demo](docs/screenshots/demo.gif) -->

</div>

---

## 📌 Overview

This is a To-Do List built as a **backend-first** project. Instead of keeping everything in the browser, the application uses a structured REST API to handle authentication, authorization, validation and database access. A React single-page application sits on top of the API.

Each user's tasks and categories are private. Every protected database operation is scoped to the authenticated user's ID obtained from the JWT, preventing users from accessing or modifying another user's data.

### Development Approach

The project was developed in phases, starting with the backend:

1. Designed the MySQL database schema and relationships.
2. Built the REST API using Express with a layered architecture.
3. Implemented authentication, validation, authorization and error handling.
4. Tested backend endpoints independently using Postman.
5. Developed the React frontend and integrated it with the API.
6. Added application-wide state management, theme customization and UI improvements.

This approach helped establish and test the backend independently before connecting the frontend.

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🔐 Authentication

- Register and log in with **username or email**
- Passwords hashed with **bcrypt**
- Stateless **JWT** sessions (1-day expiry)
- Protected routes on both the API and the UI
- Change password
- Edit profile information
- Delete account

</td>
<td width="50%" valign="top">

### ✅ Task Management

- Create, edit and delete tasks
- Three statuses: **Pending → In Progress → Completed**
- Four priority levels: **None, Low, Medium, High**
- Assign tasks to custom categories
- Search tasks by title
- Filter by status, priority and category

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🗂️ Categories

- User-defined categories
- A permanent **`NONE`** category is created for each user during registration
- Category creation and registration use database transactions
- Rename or delete categories
- The `NONE` category is protected from modification and deletion

</td>
<td width="50%" valign="top">

### 📊 Dashboard & UI

- Stat cards for total, pending, in-progress and completed tasks
- Recent tasks list
- **Light / Dark / System** theme
- **5 accent palettes**: Violet, Blue, Emerald, Rose, Amber
- Persistent theme and palette preferences
- Confirmation dialogs for destructive actions
- Responsive sidebar navigation

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### 🛡️ Backend Engineering

- Layered architecture: **routes → middleware → controllers → models**
- Request validation middleware for write endpoints
- Ownership-check middleware for task and category routes
- Parameterized SQL queries using a `mysql2` connection pool to prevent SQL injection
- Account deletion cascades through tasks and categories inside a single **transaction**
- Consistent JSON response structure with success indicators and resource-specific data
- Centralized error handling

</td>
</tr>
</table>

---

## 📸 Screenshots

Screenshots are stored in [`docs/screenshots/`](docs/screenshots/).

| Login | Dashboard |
|:---:|:---:|
| ![Login](docs/screenshots/login-light.png) | ![Dashboard](docs/screenshots/dashboard-light.png) |
| **All Tasks (search & filters)** | **Create / Edit Task** |
| ![All Tasks](docs/screenshots/all-tasks-light.png) | ![Create / Edit Modal](docs/screenshots/create-edit-task-light.png) |
| **Categories** | **Account Settings & Themes** |
| ![Categories](docs/screenshots/categories-light.png) | ![Account Settings](docs/screenshots/account-settings-light.png) |

<details>
<summary><b>🌙 Dark mode</b></summary>

<br>

| Login | Dashboard |
|:---:|:---:|
| ![Login](docs/screenshots/login-dark.png) | ![Dashboard](docs/screenshots/dashboard-dark.png) |
| **All Tasks (search & filters)** | **Create / Edit Task** |
| ![All Tasks](docs/screenshots/all-tasks-dark.png) | ![Create / Edit Modal](docs/screenshots/create-edit-task-dark.png) |
| **Categories** | **Account Settings & Themes** |
| ![Categories](docs/screenshots/categories-dark.png) | ![Account Settings](docs/screenshots/account-settings-dark.png) |

</details>

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, React Router 7, Context API, Vite, Font Awesome, CSS |
| **Backend** | Node.js, Express 5, `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` |
| **Database** | MySQL (via `mysql2/promise` connection pool) |
| **Tooling** | ESLint, Nodemon, Postman |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[React SPA<br/>Vite] -- "fetch + Bearer JWT" --> B[Express API]
    B --> C[Auth Middleware<br/>JWT Verification]
    C --> D[Validation &<br/>Ownership Middleware]
    D --> E[Controllers]
    E --> F[Models<br/>Parameterized SQL]
    F --> G[(MySQL)]
```

### Project Structure

```text
To-Do-List-FS/
├── backend/
│   ├── config/              # MySQL connection pool
│   ├── controller/          # Request handlers
│   ├── middleware/          # Authentication, validation, ownership, errors
│   ├── models/               # Database queries
│   ├── routes/               # Express routers
│   ├── app.js                # Express app setup
│   └── server.js             # Server entry point
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/       # Reusable UI components
│       ├── context/          # AuthContext, TaskContext, ThemeContext
│       ├── services/         # API client and resource services
│       ├── *.jsx             # Application pages and components
│       ├── *.css             # Component and page styles
│       ├── App.jsx
│       └── main.jsx
│
├── database/
│   └── schema.sql            # Tables and priority seed data
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+ and npm
- **MySQL** 8+

### 1. Clone the repository

```bash
git clone https://github.com/FrozzenIce/To-Do-List-FS.git
cd To-Do-List-FS
```

### 2. Set up the database

```bash
mysql -u root -p < database/schema.sql
```

<details>
<summary>View database schema</summary>

```sql
CREATE DATABASE IF NOT EXISTS todo_app;
USE todo_app;

CREATE TABLE users (
    user_id    INT AUTO_INCREMENT PRIMARY KEY,
    username   VARCHAR(50)  NOT NULL UNIQUE,
    email      VARCHAR(100) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL
);

CREATE TABLE priorities (
    priority_id   INT AUTO_INCREMENT PRIMARY KEY,
    priority_name VARCHAR(20) NOT NULL
);

INSERT INTO priorities (priority_name)
VALUES ('None'), ('Low'), ('Medium'), ('High');

CREATE TABLE categories (
    category_id   INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL,
    user_id       INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE tasks (
    task_id     INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    status      ENUM('0', '1', '2') NOT NULL DEFAULT '0',
    priority_id INT NOT NULL DEFAULT 1,
    category_id INT NOT NULL,
    user_id     INT NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (priority_id) REFERENCES priorities(priority_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
```

**Task status mapping:**

| Value | Status |
|---|---|
| `0` | Pending |
| `1` | In Progress |
| `2` | Completed |

</details>

### 3. Configure and run the backend

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MySQL credentials and JWT secret.

```env
PORT=5000
HOST=localhost
DBUSER=root
DBPASSWORD=your_mysql_password
DATABASE=todo_app
JWT_SECRET=replace_with_a_long_random_string
```

Start the backend:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 4. Configure and run the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at `http://localhost:5173`.

Open **http://localhost:5173**, create an account and start adding tasks. 🎉

---

## 📡 API Reference

**Base URL:** `http://localhost:5000/api`

🔒 indicates that the endpoint requires the `Authorization: Bearer <token>` header.

<details open>
<summary><b>Authentication</b> — <code>/api/auth</code></summary>

| Method | Endpoint | Description | Authentication |
|---|---|---|:---:|
| `POST` | `/register` | Register an account and create its default `NONE` category | No |
| `POST` | `/login` | Log in using username/email and password; returns a JWT | No |
| `GET` | `/me` | Get the current user's profile | 🔒 |
| `PUT` | `/me` | Update username and email | 🔒 |
| `PUT` | `/change-password` | Change password using current and new passwords | 🔒 |
| `DELETE` | `/me` | Delete the account and associated data | 🔒 |

</details>

<details>
<summary><b>Tasks</b> — <code>/api/tasks</code></summary>

| Method | Endpoint | Description | Authentication |
|---|---|---|:---:|
| `POST` | `/` | Create a task | 🔒 |
| `GET` | `/` | List the user's tasks (newest first) | 🔒 |
| `GET` | `/:taskId` | Get a specific task | 🔒 |
| `PUT` | `/:taskId` | Update a task | 🔒 |
| `DELETE` | `/:taskId` | Delete a task | 🔒 |
| `GET` | `/search?keyword=` | Search tasks by title | 🔒 |
| `GET` | `/status/:status` | Filter by status (`0`, `1`, `2`) | 🔒 |
| `GET` | `/priority/:priorityId` | Filter by priority | 🔒 |
| `GET` | `/category/:categoryId` | Filter by category | 🔒 |

**Task request body**

```json
{
    "taskTitle": "Finish project report",
    "taskPriorityId": 4,
    "taskCategoryId": 2,
    "taskStatus": 0
}
```

</details>

<details>
<summary><b>Categories</b> — <code>/api/category</code></summary>

| Method | Endpoint | Description | Authentication |
|---|---|---|:---:|
| `POST` | `/` | Create a category using `categoryName` | 🔒 |
| `GET` | `/` | List the user's categories | 🔒 |
| `GET` | `/:categoryId` | Get a specific category | 🔒 |
| `PUT` | `/:categoryId` | Rename a category (except `NONE`) | 🔒 |
| `DELETE` | `/:categoryId` | Delete a category (except `NONE`) | 🔒 |

</details>

<details>
<summary><b>Priorities & Health</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/priority` | List all priority levels |
| `GET` | `/api/priority/:priorityId` | Get a specific priority |
| `GET` | `/api/health` | Health check |

</details>

---

## 👤 Author

**Pranjal** — B.E. Information Technology, NCIT (Pokhara University)

[![GitHub](https://img.shields.io/badge/GitHub-FrozzenIce-181717?style=flat&logo=github)](https://github.com/FrozzenIce)

---

<div align="center">

If you found this project useful, consider giving it a ⭐

</div>