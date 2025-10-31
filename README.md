# 🌍 BookIt: Experiences & Slots

A fullstack booking platform that allows users to explore travel experiences, view available slots, apply promo codes, and complete bookings — built as part of the **Fullstack Intern Assignment**.


## 🚀 Live Demo

- **Frontend (Vercel):** [https://book-it-gamma-roan.vercel.app/](https://book-it-gamma-roan.vercel.app/)  
- **Backend (Render):** [https://bookit-j8q3.onrender.com/](https://bookit-j8q3.onrender.com/)  

## 🧩 Tech Stack

### Frontend
- ⚛️ **React + TypeScript** (Vite)
- 💨 **TailwindCSS** for responsive and modern UI
- 🔄 **Axios** for API requests
- 🔐 **React Router** for navigation

### Backend
- 🧠 **Node.js + Express.js**
- 🗄️ **MongoDB** for database
- 🛡️ **CORS** + **dotenv**




##  Installation & Setup

### 1️⃣ Clone the Repository

git clone https://github.com/JatinnVaityy/BookIt.git

cd BookIt

### 2️⃣ Setup Backend

cd backend

npm install

node index.js

Make sure your .env file includes:

PORT=5000

MONGO_URI=your_mongodb_connection_string

### 3️⃣ Setup Frontend

cd frontend

npm install

npm run dev

### 4️⃣ Run Both

Frontend runs on http://localhost:5173

Backend runs on http://localhost:5000

## API Endpoints

GET	/experiences	Fetch all experiences

GET	/experiences/:id	Fetch details and slots for a specific experience

POST	/bookings	Create a booking entry

POST	/promo/validate	Validate promo codes like SAVE10, FLAT100
