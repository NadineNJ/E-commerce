# 🛍️ Shopper Tunisie

A full-stack e-commerce web app built for the Tunisian market — clothing for women, men, and kids.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat&logo=mongodb)
![License](https://img.shields.io/badge/license-MIT-pink)



## ✨ Features

- 🔐 JWT authentication (register / login)
- 🛒 Persistent cart synced to the database
- 📦 Full checkout with 24 Tunisian governorats & local payment methods
- 👤 User profile with order history
- 💬 AI chatbot with conversation history saved per user
- 💰 Prices in Tunisian Dinar (DT)
- 🇫🇷 Fully in French



## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopper
JWT_SECRET=your_secret_key
```

```bash
node seed.js   # seed the database (run once)
npm run dev    # http://localhost:5000
```

### Frontend

```bash
npm install
npm start      # http://localhost:3000
```


## 🧰 Tech Stack

**Frontend** — React 19, React Router, Context API

**Backend** — Node.js, Express, MongoDB, Mongoose, JWT, bcrypt



## 📄 License

MIT © 2025 Shopper Tunisie