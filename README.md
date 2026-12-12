# FoodRescue 

A MERN Stack food donation platform that connects food donors with NGOs to reduce food wastage and support communities in need.

## About the Project

FoodRescue provides a platform where donors can share available food, NGOs can request donations, and administrators can manage platform activities.

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control (Donor, NGO, Admin)
- Forgot password and email-based password reset

### Donor
- Add and manage food listings
- View food requests
- Accept or reject NGO requests
- Manage donation status

### NGO
- Browse available food donations
- Request food donations
- View and manage requests
- Cancel or complete requests

### Admin
- Admin dashboard and statistics
- Manage users and food listings
- View donation requests
- Activate, deactivate, or delete users

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| Email | Nodemailer, Brevo SMTP |
| API Testing | Postman |
| Version Control | Git, GitHub |

## Project Structure

```text
FoodRescue/
├── Frontend/
│   └── src/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── utils/
├── postman/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jaideeprachhA/FoodRescue.git
cd FoodRescue
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using the following variables:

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

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Environment Variables

Configure your own MongoDB Atlas connection, JWT secret, and Brevo SMTP credentials.

**Never commit your actual `.env` files or credentials to GitHub.**

## Future Improvements

- Deploy the application to a cloud platform
- Improve UI responsiveness and user experience
- Add further food donation analytics

## Author

**Jaideep Rachha**

GitHub: [jaideeprachhA](https://github.com/jaideeprachhA)

---

*FoodRescue — Reducing food waste, one donation at a time.*
