<h1 align="center">🎉 EventHub</h1>

<p align="center">
A Full Stack Event Management System built using the MERN Stack.
</p>

---

# 🚀 Project Overview

**EventHub** is a full-stack Event Management System that allows users to discover and register for events, organizers to create and manage events, and administrators to review and approve events before they are published. The platform simplifies event management with role-based access and a user-friendly interface.

---

<details>
<summary><strong>📑 Table of Contents</strong></summary>

- 💡 Problem Statement
- ✅ Proposed Solution
- 🔧 Tech Stack
- ✨ Features
- 🔄 Workflow
- 📦 Local Setup

</details>

---

# 💡 Problem Statement

Managing events manually can be difficult and time-consuming. Handling registrations, participant details, and event approvals often requires multiple tools or manual work. EventHub brings everything together on a single platform to simplify the entire event management process.

---

# ✅ Proposed Solution

EventHub provides a centralized platform where:

- 👤 Users can browse and register for events.
- 🎯 Organizers can create and manage events.
- 🛡️ Administrators can approve or reject events before they are published.
- 🔐 Secure authentication and role-based authorization protect application resources.

---

# 🔧 Tech Stack

<div align="center">

<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>

<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white"/>

<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white"/>

<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>

</div>

---

# ✨ Features

- 🎭 Role-Based Dashboards for Users, Organizers, and Admins.
- 📝 Event Creation, Editing, and Management.
- 🎫 Event Registration with Digital Ticket Generation.
- 🛡️ Admin Event Approval System.

---

# 🔄 Workflow

## 👤 User Workflow

- Register and log in securely using email and password.
- Browse approved events, view event details, and register for an event.
- Receive a digital ticket after successful registration.
- View registered events from the **My Registrations** page.

### 🎫 Digital Ticket

<img src="screenshots/ticket.png" width="500"/>

### 📋 My Registrations

<img src="screenshots/my-registrations.png" width="500"/>

---

## 🎯 Organizer Workflow

- Create, edit, and manage events.
- Monitor participant registrations for each event.

### 🎯 Organizer Dashboard

<img src="screenshots/organizer-dashboard.png" width="600"/>

---

## 🛡️ Admin Workflow

- Review newly created events submitted by organizers.
- Approve or reject events before they are published to users.

### 🛡️ Admin Dashboard

<img src="screenshots/admin-dashboard.png" width="400"/>

---

# 📦 Local Setup

### Clone the Repository

```bash
git clone https://github.com/sailaja-37/EventHub.git
```

### Navigate to the Project

```bash
cd EventHub
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

### Create a `.env` File Inside the `server` Folder

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Start the Backend

```bash
cd server
npm run dev
```

### Start the Frontend

```bash
cd ../client
npm run dev
```

### Run the Application

**Frontend**

```
http://localhost:5173
```

**Backend**

```
http://localhost:5000
```
