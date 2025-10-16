# 🛒 Catalog Management System

A full-stack product management web app built with **React**, **Material UI**, and **Node.js**.  
It allows users to browse products, filter by category, search, sort, and manage a personalized shopping cart — with login handled via **Redux** and backend support for CORS proxying.

---

## 🚀 Features
- 📦 Product list using **Material UI DataGrid**
- 🖼️ Product image displayed in each row
- 🔍 Search products by name
- 🏷️ Filter by category (dropdown)
- 🔃 Sort by price (ASC & DESC)
- 🔐 Multi-user login with **Redux state management**
- 🛍️ User-specific cart functionality
- 🧾 Place order → cart automatically clears
- 💾 Persistent data on refresh (pagination, filters, cart, etc.)
- 🐢 Lazy loading + error handling + loaders implemented
- 📱 Fully responsive design
- ⚙️ Pagination integrated directly within **DataGrid**
- ☁️ Frontend deployed on **Vercel**
- 🌐 Backend proxy (`server.js`) handles CORS issues for API requests

---

## 🧠 Tech Stack
- **Frontend:** React, Material UI (MUI)
- **State Management:** Redux Toolkit
- **Backend:** Node.js (Express – simple `server.js` used as a proxy)
- **Deployment:** Vercel (frontend)
- **Version Control:** Git & GitHub

---

## 📸 Demo Video
🎥 [Click here to watch the demo](./demo.mp4)  
(*Attach your demo recording as `demo.mp4` in the project root before pushing to GitHub.*)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>



### Install dependencies
npm install
Start the Node.js backend (CORS proxy)
node server.js
Start the React frontend
npm start