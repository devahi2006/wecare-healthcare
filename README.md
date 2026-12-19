# WeCare – Healthcare Appointment Platform 🏥

A full-stack healthcare appointment management platform that simplifies the process of finding doctors, booking appointments, and managing patient appointments.

🌐 Live Demo:https://wecare-healthcare.vercel.app/

💻 Frontend Repository:https://github.com/devahi2006/wecare-healthcare

⚙️ Backend Repository:https://github.com/devahi2006/wecare-backend

## 📌 Project Overview

WeCare is a full-stack web application developed to make healthcare appointment management easier and more accessible.

Patients can register, log in securely, explore available doctors, book appointments, view their appointment details, and cancel appointments.

The application uses React.js for the frontend and Spring Boot REST APIs for backend services, with a cloud-hosted database.

## ✨ Features

- User registration and login
- JWT-based authentication
- Secure password encryption using BCrypt
- Doctor listing and profile viewing
- Online appointment booking
- View booked appointments
- Appointment cancellation
- Appointment validation
- Duplicate appointment prevention
- RESTful API integration
- Cloud deployment

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Java, Spring Boot |
| Database | MySQL / TiDB |
| Authentication | Spring Security, JWT, BCrypt |
| API | REST APIs |
| Tools | Git, GitHub, Postman, VS Code |
| Deployment | Vercel, Render |

## 📸 Screenshots

Add your actual application screenshots in the `screenshots` folder.

### Home Page
![WeCare Home Page](screenshots/home.png)

### Login Page
![WeCare Login Page](screenshots/login.png)

### Doctors Page
![WeCare Doctors Page](screenshots/doctors.png)

### Appointment Booking
![WeCare Appointment Booking](screenshots/appointment.png)

### My Appointments
![WeCare My Appointments](screenshots/my-appointments.png)

## 🏗️ System Architecture

             PATIENT
                |
                v
       React.js Frontend
          (Vercel)
                |
          HTTP / REST API
                |
                v
       Spring Boot Backend
            (Render)
                |
       Spring Security + JWT
                |
                v
         Service Layer
                |
                v
       Repository Layer
                |
                v
        MySQL / TiDB

### Frontend
- Built using React.js and JavaScript.
- Uses React Router for navigation.
- Communicates with backend services through REST APIs.
- Provides responsive user interfaces for appointment management.

### Backend
- Developed using Java and Spring Boot.
- Implements RESTful APIs.
- Uses Spring Security and JWT for authentication.
- Uses BCrypt for password hashing.
- Handles doctor and appointment management.

### Database
- MySQL-compatible cloud database hosted using TiDB.
- Stores user, doctor, and appointment information.

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- Java Development Kit (JDK) compatible with the backend project
- Maven
- MySQL or TiDB database
- Git

### 1. Clone the Frontend Repository

git clone https://github.com/devahi2006/wecare-healthcare.git
cd wecare-healthcare


### 2. Install Frontend Dependencies

npm install


### 3. Start the Frontend

npm run dev

Open the local URL displayed in your terminal, usually:

http://localhost:5173

### 4. Clone the Backend Repository

Open another terminal:

git clone https://github.com/devahi2006/wecare-backend.git
cd wecare-backend


### 5. Configure Database

Configure the following environment variables for the backend:

properties
DB_HOST=your_database_host
DB_PORT=your_database_port
DB_NAME=wecare_db
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password


Also configure the JWT secret required by your backend security implementation.

Do not commit real credentials or secret keys to GitHub.

### 6. Run the Backend

./mvnw spring-boot:run


On Windows:

mvnw.cmd spring-boot:run

Make sure the frontend API configuration points to the running backend.

## 🌍 Live Deployment

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://wecare-healthcare.vercel.app/ |
| Backend | Render | https://wecare-backend-8aw2.onrender.com |
| Database | TiDB Cloud | Cloud-hosted |

## 🎯 Learning Outcomes

- Full-stack application development
- React.js frontend development
- Spring Boot backend development
- REST API integration
- JWT authentication and authorization
- Database integration
- Application deployment using cloud platforms
- Debugging and API testing

## 👩‍💻 Developer

Devahi G

- GitHub: https://github.com/devahi2006
- LinkedIn: https://linkedin.com/in/devahigovind

⭐ If you find this project interesting, consider giving the repository a star!
