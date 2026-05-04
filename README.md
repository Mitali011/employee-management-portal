# Employee Management Portal

A full-stack web application for managing employee records, built using React and Spring Boot (Java).  
This project allows users to perform CRUD operations and search employees efficiently.

---

## 🚀 Tech Stack

- Frontend: React.js, Bootstrap
- Backend: Spring Boot (Java)
- API Communication: REST APIs (Axios)
- Build Tools: Gradle, npm

---

## ✨ Features

- Add new employees  
- View all employees  
- Update employee details  
- Delete employees  
- Search employees by name  
- Backend validation for input fields  

---

## ⚙️ Setup & Run Instructions

### 1. Clone the repository
git clone https://github.com/Mitali011/employee-management-portal.git cd employee-management-portal

### 2. Run Backend
cd backend ./gradlew bootRun
Backend runs at: http://localhost:8080

### 3. Run Frontend
cd frontend npm install npm start
Frontend runs at: http://localhost:3000

---

## 🔗 API Endpoints

- GET /users → Fetch all users  
- POST /user → Add new user  
- GET /user/{id} → Get user by ID  
- PUT /user/{id} → Update user  
- DELETE /user/{id} → Delete user  
- GET /users/search?name=xyz → Search users  

---

## 🧠 What I Learned

- Building REST APIs using Spring Boot  
- Connecting frontend with backend using Axios  
- Managing state in React  
- Implementing search and validation  
- Structuring a full-stack application  

---

## 👩‍💻 Author

Mitali Goyal

---

## 📌 Future Improvements

- Add pagination  
- Improve UI/UX  
- Add authentication (login/signup)  
- Deploy application  
