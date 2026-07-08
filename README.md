# SurplusToServe

> Connecting surplus food with those in need.

SurplusToServe is a full-stack web application designed to bridge the gap between food donors and non-governmental organizations (NGOs). By leveraging real-time location mapping and automated SMS notifications, the platform ensures that excess food is directed to the appropriate channels as efficiently as possible.

---

## Architecture Overview

The project is built on a modern JavaScript stack, ensuring high performance, scalability, and ease of maintenance.

### Frontend
- **React.js (v18)**: Component-driven UI library.
- **Vite**: High-performance frontend tooling and bundler.
- **TailwindCSS**: Utility-first CSS framework for rapid and responsive UI styling.
- **Framer Motion**: Production-ready animation library.
- **React Router**: Single-page application (SPA) routing.

### Backend
- **Node.js & Express.js**: High-performance backend REST API.
- **MongoDB & Mongoose**: NoSQL database for flexible data modeling.
- **JSON Web Tokens (JWT) & bcrypt**: Secure user authentication and password hashing.
- **Socket.io**: Real-time bidirectional event-based communication.
- **Twilio API**: Automated SMS notifications to alert NGOs of new donations.
- **OpenCage API**: Reverse geocoding to automatically resolve map coordinates to physical addresses.

---

## Getting Started

### 1. Prerequisites
Ensure you have the following installed on your local environment:
- **Node.js** (v18.x or higher)
- **MongoDB** (Running locally on the default port `27017`)

### 2. Installation
Clone the repository and install all dependencies for both the frontend and the backend from the root directory.

```bash
# Install dependencies for both frontend and backend concurrently
npm run install:all
```

### 3. Environment Configuration
The backend requires environment variables to function correctly. A default configuration is provided, but you must configure your API keys if you want to utilize the SMS and Geocoding features.

Navigate to `backend/.env` and configure the following parameters:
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

### 4. Running the Project Locally
The project utilizes `concurrently` to start both environments simultaneously. From the root directory, execute:

```bash
npm run dev
```

- **Frontend Application:** `http://localhost:5173`
- **Backend API:** `http://localhost:4040`

---

## Project Structure

```text
SurplusToServe/
 |-- backend/          # Express.js REST API & MongoDB Models
 |   |-- server.js     # Main entry point for the backend
 |   |-- .env          # Environment variables
 |   |-- package.json  # Backend dependencies
 |-- frontend/         # React + Vite Frontend application
 |   |-- src/          # React components, pages, and hooks
 |   |-- vite.config.ts
 |   |-- package.json  # Frontend dependencies
 |-- package.json      # Root workspace configuration (concurrent scripts)
```
