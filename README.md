# 🍲 SurplusToServe

> **Connecting surplus food with those in need.**

SurplusToServe is a modern, full-stack web application designed to bridge the gap between food donors and NGOs. By leveraging real-time location mapping and automated SMS notifications, we ensure that excess food reaches the right hands as quickly as possible.

---

## 🚀 Tech Stack

We rebuilt this frontend from the ground up to utilize a modern, scalable JavaScript ecosystem.

### **Frontend (Client)**
- **React.js (v18)** - Component-driven UI library
- **Vite** - Blazing fast frontend tooling and bundler
- **TailwindCSS** - Utility-first CSS framework for rapid UI styling
- **Framer Motion** - Fluid, production-ready animations
- **React Router** - Seamless single-page application (SPA) routing
- **Lucide & React Icons** - Modern iconography

### **Backend (Server)**
- **Node.js & Express.js** - High-performance backend API
- **MongoDB & Mongoose** - NoSQL database for flexible data modeling (Migrated from MySQL)
- **JSON Web Tokens (JWT) & bcrypt** - Secure user authentication and password hashing
- **Socket.io** - Real-time bidirectional event-based communication
- **Twilio API** - Automated SMS notifications to alert NGOs of new donations
- **OpenCage API** - Reverse geocoding to automatically resolve map coordinates to addresses

---

## 🛠️ Getting Started

### 1. Prerequisites
Ensure you have the following installed on your local machine:
- **Node.js** (v18.x or higher)
- **MongoDB** (Running locally on default port `27017`)

### 2. Installation
Clone the repository and install all dependencies for both the frontend and the backend.

```bash
# Install dependencies for both frontend and backend automatically
npm run install:all
```

### 3. Environment Configuration
The backend requires environment variables to function correctly. A default configuration is provided, but you must configure your API keys if you want SMS and Geocoding features.

Navigate to `backend/.env` and configure:
```env
PORT=4040
MONGODB_URI=mongodb://127.0.0.1:27017/surplustoserve
JWT_SECRET=your_super_secret_key

# Third-Party APIs (Optional but recommended)
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
OPENCAGE_API_KEY=your_opencage_key
```

### 4. Running the frontend Locally
You do **not** need to open two separate terminals! We use `concurrently` to start everything up at once.

From the root directory, simply run:
```bash
npm run dev
```

- 🌍 **Frontend Application:** `http://localhost:5173`
- 🔌 **Backend API Engine:** `http://localhost:4040`

---

## 📂 frontend Structure

```text
📦 SurplusToServe
 ┣ 📂 backend          # Express.js REST API & MongoDB Models
 ┃ ┣ 📜 server.js      # Main entry point for the backend
 ┃ ┣ 📜 .env           # Environment variables
 ┃ ┗ 📜 package.json   # Backend dependencies
 ┣ 📂 frontend          # React + Vite Frontend application
 ┃ ┣ 📂 src            # React components, pages, and hooks
 ┃ ┣ 📜 vite.config.ts # Vite configuration
 ┃ ┗ 📜 package.json   # Frontend dependencies
 ┗ 📜 package.json     # Root workspace configuration (concurrent scripts)
```

---
*Made with ❤️ to eliminate food waste.*
