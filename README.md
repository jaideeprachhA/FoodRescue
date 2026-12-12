# 🍃 FoodRescue – Food Donation Management Platform

**Reducing food waste, one donation at a time.**

FoodRescue is a MERN Stack-based food donation platform that connects food donors with Non-Governmental Organizations (NGOs). It helps reduce food wastage by allowing donors to share surplus food and enabling NGOs to discover and request available donations.

The platform provides separate dashboards and role-based access for Donors, NGOs, and Administrators.

---

## 📌 1. Project Overview

Food wastage and food insecurity are major social challenges. FoodRescue aims to address these issues through a centralized digital platform where surplus food can be shared with communities in need.

The application simplifies the donation process by connecting donors and NGOs through an easy-to-use interface.

## ✨ 2. Features and Functionality

### 🔐 Authentication and Authorization

- User registration and login.
- JWT-based authentication.
- Role-based access control (Donor, NGO, Admin).
- Forgot password and email-based password reset.

### 👨‍🍳 Donor Module

- Donor dashboard.
- Add and manage food listings.
- View food requests from NGOs.
- Accept or reject NGO requests.
- Manage donation status.

### 🏢 NGO Module

- NGO dashboard.
- Browse available food donations.
- View food donation details.
- Request food donations.
- View and manage submitted requests.
- Cancel or complete requests.

### 🛡️ Admin Module

- Admin dashboard and statistics.
- Manage registered users.
- Manage food listings.
- View donation requests.
- Activate, deactivate, or delete users.

### 🌐 General Features

- Responsive user interface.
- Separate dashboards based on user roles.
- About and How It Works pages.
- Email-based password recovery.

---

## 🛠️ 3. Technologies Used

| Category                 | Technologies               |
| ------------------------ | -------------------------- |
| Frontend                 | React.js, Vite, JavaScript |
| Backend                  | Node.js, Express.js        |
| Database                 | MongoDB Atlas, Mongoose    |
| Authentication           | JSON Web Token (JWT)       |
| Email Service            | Nodemailer, Brevo SMTP     |
| API Testing              | Postman                    |
| Version Control          | Git, GitHub                |
| Code Editor              | Visual Studio Code         |
| AI Development Assistant | Code0 (where used)         |
| Deployment               | Render                     |

---

## 🏗️ 4. Application Architecture

FoodRescue follows a three-tier architecture consisting of the frontend, backend, and database layers.

### Architecture Diagram

```mermaid
flowchart TD
    A[Users: Donor / NGO / Admin]
    B[React.js Frontend]
    C[REST API Requests]
    D[Node.js + Express Backend]
    E[Authentication Middleware]
    F[Controllers and Business Logic]
    G[MongoDB Atlas]
    H[Email Service - Brevo SMTP]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F <--> G
    F --> H
    F --> D
    D --> B
```

### Frontend Layer

- Developed using React.js and Vite.
- Provides user interfaces for Donors, NGOs, and Administrators.
- Handles navigation and user interactions.
- Communicates with backend REST APIs.

### Backend Layer

- Developed using Node.js and Express.js.
- Handles API requests and business logic.
- Implements JWT authentication and role-based authorization.
- Manages food donations and NGO requests.

### Database Layer

- MongoDB Atlas stores application data.
- Mongoose manages database models and operations.
- Stores user details, food listings, and donation requests.

### Email Integration

- Nodemailer handles email communication.
- Brevo SMTP is used for sending password-reset emails.

---

## 📁 5. Project Structure

```text
FoodRescue/
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── donor/
│   │   │   ├── ngo/
│   │   │   └── admin/
│   │   ├── styles/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── package.json
│
├── postman/
├── .gitignore
└── README.md
```

---

## ⚙️ 6. Setup and Installation

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/jaideeprachhA/FoodRescue.git

cd FoodRescue
```

### Step 2: Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173

SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=your_smtp_login
SMTP_PASS=your_smtp_key
EMAIL_FROM=your_verified_sender_email
```

Replace the placeholder values with your actual credentials.

### Step 3: Frontend Setup

Open another terminal:

```bash
cd Frontend

npm install
```

Configure the frontend API base URL to point to your local backend server.

---

## ▶️ 7. How to Run the Application

### Start Backend

From the backend directory:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### Start Frontend

From the Frontend directory:

```bash
npm run dev
```

Open the URL displayed by Vite, usually:

```text
http://localhost:5173
```

### Application Workflow

1. Register as a Donor or NGO.
2. Log in using your credentials.
3. Donors can create food listings.
4. NGOs can browse available food donations.
5. NGOs can submit food requests.
6. Donors can manage incoming requests.
7. Administrators can manage platform activities.

---

## 📸 8. Screenshots and Demonstration

Screenshots of the application can be added to the repository under:

```text
screenshots/
```

Recommended screenshots:

| Screenshot          | Description                |
| ------------------- | -------------------------- |
| home.png            | FoodRescue homepage        |
| login.png           | Login page                 |
| register.png        | Registration page          |
| donor-dashboard.png | Donor dashboard            |
| food-listing.png    | Create food donation       |
| ngo-dashboard.png   | NGO dashboard              |
| browse-food.png     | Browse available donations |
| admin-dashboard.png | Admin dashboard            |
| about.png           | About page                 |
| how-it-works.png    | How It Works page          |

### Live Application

https://foodrescue-1-97s8.onrender.com/

### GitHub Repository

[https://github.com/jaideeprachhA/FoodRescue](https://github.com/jaideeprachhA/FoodRescue)

---

## 🤖 9. AI Development Experience – Code0

Code0 was explored as an AI-powered development assistant during the FoodRescue development process.

AI-assisted development tools can support software development by helping developers understand existing code, generate implementation suggestions, identify errors, and improve development efficiency.

For an accurate account of Code0's contribution, document only the tasks it actually assisted with during this project.

### 10. AI-Assisted Development Tasks

The following are examples of specific tasks to include if they reflect your actual Code0 sessions:

1. **React Component Development:** Assistance with creating and organizing reusable React components and frontend page structures.

2. **REST API Development:** Assistance with understanding and implementing Express.js API endpoints and backend request handling.

3. **Authentication and Authorization:** Assistance with JWT authentication flows, protected routes, and role-based access control.

4. **Debugging and Error Resolution:** Assistance with identifying frontend-backend integration issues, API errors, and JavaScript runtime errors.

5. **Code Review and Optimization:** Assistance with understanding existing code, improving code readability, and identifying potential improvements.

---

## 🚀 11. Deployment

FoodRescue is deployed using Render, with MongoDB Atlas used as the cloud database.

- Frontend: Render Static Site.
- Backend: Render Web Service.
- Database: MongoDB Atlas.

---

## 🔮 12. Future Improvements

- Real-time donation notifications.
- Food donation analytics and reporting.
- Location-based food donation discovery.
- Improved donation tracking.

---

## 👨‍💻 Author

**Jaideep Rachha**

GitHub: [jaideeprachhA](https://github.com/jaideeprachhA)

---

**FoodRescue – Reducing food waste, one donation at a time.**
