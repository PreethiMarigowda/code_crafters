AI-Powered Food Redistribution System

Code Crafters is a full-stack web application developed to reduce food waste and help redistribute surplus food efficiently to people in need.
The platform connects Donors, Receivers, and Delivery Agents using real-time donation management and AI-based urgency detection.

🚀 Features
👤 User Authentication
User Registration
Login System
Role-based users

🍲 Donation Management
Add food donations
View available donations
Claim donations
Track donation status

🤖 AI Urgency Detection
Detects food nearing expiry
Calculates remaining hours automatically
Highlights urgent donations

🚚 Delivery Tracking
Assign delivery agents
Update delivery status
Mark deliveries as completed

📦 Receiver Dashboard
View claimed donations
Track delivery progress
🛠️ Tech Stack
Frontend
React.js
CSS
Backend
Node.js
Express.js
Database
MySQL
API Testing
Postman

📂 Project Structure
code_crafters/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │
│   ├── public/
│   ├── package.json
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/PreethiMarigowda/code_crafters.git

2️⃣ Backend Setup
Go to backend folder
cd backend
Install dependencies
npm install
Start backend server
node server.js

Server runs on:
http://localhost:5000

3️⃣ Frontend Setup
Open new terminal
cd frontend
Install dependencies
npm install
Start React app
npm start

Frontend runs on:
http://localhost:3000

🧪 API Endpoints
Authentication
Register User
POST /register
Login User
POST /login

Donations
Add Donation
POST /donate
Get Donations
GET /donations
Claim Donation
PUT /claim/:id
Delivery
Assign Delivery Agent
PUT /assign-delivery/:id
Update Delivery Status
PUT /update-delivery/:id
AI Urgency Detection
Get Urgent Donations
GET /urgent-donations

📸 Screenshots
Login Page
User login interface
Donation Dashboard
View and claim food donations
Add Donation
Add surplus food details
My Claims
Track claimed donations

🔥 Future Enhancements
Firebase integration
Live location tracking
Real-time notifications
AI-based route optimization
Food image upload
Chat support

👩‍💻 Developed By
Preethi Marigowda

📜 License
This project is developed for educational and social impact purposes.
