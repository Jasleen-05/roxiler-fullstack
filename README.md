# 🚀 Roxiler Fullstack Project

A full-stack web application built with **React (frontend)** and **Node.js + Express + PostgreSQL (backend)**.  
It includes authentication, user roles (**Admin, Owner, User**), light/dark mode support, and role-based dashboards.

## 🌐 Live App

[Open the deployed Roxiler app](https://roxiler-fullstack-or7q.vercel.app)

---

## ✨ Features
- 🔑 **Authentication (Signup/Login)** with JWT & bcrypt  
- 🌓 **Light/Dark Mode** using Tailwind CSS  
- 👤 **User Dashboard** – search stores, rate stores, update password  
- ⚙️ **Account Settings** – update address or delete your account
- 🛠 **Admin Dashboard** – manage users & stores  
- 🏬 **Owner Dashboard** – manage owned stores  
- 🎨 Modern UI with Tailwind + Context API  

---

## 📂 Project Structure
```
roxiler-fullstack/
│── backend/ # Express + PostgreSQL backend
│ ├── src/models/ # Sequelize models (User, Store, Rating)
│ ├── src/routes/ # Routes (auth, admin, user, owner)
│ ├── src/server.js # App entry point
│ └── ...
│
│── frontend/ # React + Vite frontend
│ ├── src/
│ │ ├── components/ # Navbar, Forms, etc.
│ │ ├── pages/ # Dashboard, Profile
│ │ ├── context/ # ThemeContext
│ │ └── ...
│
└── README.md
```

---

## ⚙️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS  
- **Backend:** Node.js, Express, Sequelize ORM  
- **Database:** PostgreSQL  
- **Auth:** JWT, bcryptjs
- **API Testing:** Postman

---

## 🚀 Run Locally

### Prerequisites

- Node.js and npm
- A Neon PostgreSQL project and its pooled connection string

### 1. Clone the repository

```bash
git clone https://github.com/Jasleen-05/roxiler-fullstack.git
cd roxiler-fullstack
```

### 2. Configure the backend

Create `backend/.env` and replace the placeholders with your Neon connection string and a long, random JWT secret:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
JWT_SECRET=replace-with-a-long-random-secret
PORT=5000
```

Keep this file private and do not commit it. The backend syncs its Sequelize models when it starts, creating the required tables if they are missing.

### 3. Configure the frontend

Create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:5000
```

Use the backend origin only: do not add `/api` or a trailing slash. Keep this file local and do not commit it.

### 4. Install and start the backend

In one terminal:

```bash
cd backend
npm install
npm start
```

The backend listens on `http://localhost:5000`. Open that URL to check that it responds with `Roxiler API is running!`.

### 5. Install and start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

To check the frontend production build, run `npm run build` from `frontend/`.

### Signup roles

Signup currently allows users to choose User, Owner, or Admin. Anyone who can access the signup page can register as an admin, so restrict admin signup before exposing the app publicly.

---

## 📸 Screenshots

Admin
    
<img width="1919" height="833" alt="image" src="https://github.com/user-attachments/assets/106c86d5-e63d-4505-a3ef-87f57d5001d0" />

Owner
    
<img width="1894" height="829" alt="image" src="https://github.com/user-attachments/assets/54908df0-9f27-415f-bcd3-abbd4ee33f17" />

User
    
<img width="1919" height="822" alt="image" src="https://github.com/user-attachments/assets/b5198701-68a7-445b-b5de-ef7fb6e5815c" />



---

##  👩‍💻 Author
Jasleen Kaur Matharoo      
📧 For queries: jasleenkaur11rps@gmail.com
