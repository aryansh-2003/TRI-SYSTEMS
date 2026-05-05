# TRI Systems - Lead Capture

Welcome to the **TRI Systems Lead Capture** project! This is a modern, full-stack web application designed with high-end, premium animations (Apple-level scrollytelling) to captivate users and a robust backend system to securely collect and manage customer leads.

## 🎯 Purpose

The purpose of this project is twofold:
1. **Frontend (User Experience):** To provide an engaging, cinematic landing page that showcases TRI Systems' services ("Why TRI Exists" and "Who We Work With") using advanced scroll-linked animations and a highly polished UI.
2. **Backend (Admin Management):** To offer a secure portal where administrators can view captured leads, delete entries, and export the data to CSV formats for further business processing.

## 🚀 Features

- **High-End Landing Page:** Features elaborate scroll-linked interactions, sticky positioning, and staggered entrance animations for a professional, enterprise-grade aesthetic.
- **Lead Generation Form:** A beautifully designed form to capture user names, emails, and direct phone numbers.
- **Admin Dashboard:** A secured portal for administrators to view all captured leads in a tabular format.
- **Data Export:** Admins can effortlessly export the captured leads database into a `.csv` file.
- **System Health Check:** Built-in endpoints to verify that the backend and frontend are communicating correctly upon initialization.
- **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.

## 🛠 Tech Stack

### Frontend
- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS (v4) with custom aesthetic utilities
- **Animations:** Framer Motion (for high-fidelity scroll animations)
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (using Mongoose ODM)
- **Middleware:** CORS, Express JSON parser

## 📂 Project Structure

The repository is structured into two main directories:

- `/frontend`: Contains the React application, UI components, pages (Landing Page, Admin Dashboard, Login), and styling assets.
- `/backend`: Contains the Express server, Mongoose models (Lead, Admin), controllers, and API routes.

## ⚙️ Getting Started

Follow these steps to set up the project locally:

### Prerequisites
- Node.js installed on your machine.
- MongoDB instance (local or MongoDB Atlas) configured.

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (create a `.env` file based on your MongoDB URI and port configuration).
4. Start the development server:
   ```bash
   npm run dev
   ```
   *(The server will typically run on `http://localhost:8000`)*

### Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(The app will be accessible at `http://localhost:5173`)*

## 🛡️ Security & Management

- **Authentication:** Admin dashboard is protected. Only authorized personnel can access and modify lead data.
- **CORS Handling:** The backend is configured to accept requests from specific frontend origins to prevent unauthorized API access.

---

*Designed and developed for TRI Systems.*
