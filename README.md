🛒 Mock E-Commerce Cart

Full-stack mock shopping cart application built for Vibe Commerce screening.

⚙️ Tech Stack

Frontend: React (CRA), React Router, Axios, CSS
Backend: Node.js, Express.js, MongoDB, Mongoose
Database: MongoDB (local or Atlas)
API: Fake Store API

📁 Project Structure
e-com/
├── backend/ # Express + MongoDB API
└── frontend/ # React UI

🧰 Setup Instructions
1️⃣ Backend
cd backend
npm install
cp .env.example .env

# Edit .env if needed (MongoDB URI)

npm run seed # Seed admin & products
npm run dev # Start backend (http://localhost:4000)

Default Admin:
username: admin
password: admin123

2️⃣ Frontend
cd ../frontend
npm install
npm install react-router-dom
npm start # Runs frontend (http://localhost:3000)

🧾 Basic Features

User register/login
Browse & add products to cart
Update / remove cart items
Checkout → store order receipts
Admin CRUD for products
View order history

🚀 Run the Application

Start MongoDB (local or Atlas).
Run backend (npm run dev).
Run frontend (npm start).
Visit http://localhost:3000

👤 Roles

Admin: Manage products & view all orders.
User: Browse, add to cart, and place orders.
