# DNK Shopping App

A full-stack E-Commerce web application built using Node.js, Express.js, and MySQL with a simple HTML, CSS, and JavaScript frontend.  
The application allows users to browse products, add them to the cart, and place orders. It also includes authentication and admin features.


---

## Overview

DNK Shopping App is a full-stack web project demonstrating essential backend and frontend integration skills.  
It uses Node.js with Express.js for server-side logic and MySQL for database management.

**Key Features:**
- User authentication (register/login)
- Product listing and details
- Add to cart and checkout system
- Order history for users
- Product management for admin
- RESTful APIs with Express
- MySQL database integration

---

## Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL |
| File Uploads | Multer |
| Hosting | Github (frontend), Render (backend) |

---

## Project Structure
```
DNK-shopping-app/
├── backend/
│ ├── src/
│ │ ├── db/ # Database connection setup
│ │ ├── controllers/ # Business logic
│ │ ├── model/ # Database queries or ORM logic
│ │ ├── routes/ # API route definitions
│ │ └── index.js # Main Express app entry
│ ├── uploads/ # Uploaded product images
│ ├── package.json
│ ├── .gitignore
│ └── .env
│
├── frontend/
│ ├── index.html
│ ├── css/
│ ├── js/
│ └── pages/
│
├── SQL-query/
│
└── README.md
```



---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/abhinav84094/DNK-shopping-app.git
cd DNK-shopping-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create MySQL Database
Then import the SQL files from the SQL-query/ folder.

### 4. Create Environment File
- PORT=3002
- DB_HOST=localhost
- DB_USER=root
- DB_PASSWORD=yourpassword
- DB_NAME=dnk_shop
- JWT_SECRET=your_secret_key


### 5. Run the Server
```bash
npm start
```

```
```

### Author
Abhinav Prakash

GitHub: abhinav84094

## 📄 Project Documentation

Detailed report covering architecture, features, tech stack, and implementation.

[View Documentation](https://github.com/abhinav84094/DNK-shopping-app/blob/main/Dealnkart_report-short.pdf)
