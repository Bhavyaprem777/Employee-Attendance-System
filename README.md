# 📋 Employee Attendance Tracking System (EATS)

A responsive, role-based web application designed to track and manage employee attendance in real time, featuring dedicated dashboards for **Employees** (personal check-in/out and attendance history) and **Managers** (team KPIs, filtering, and reporting).

🔗 **Live Demo:** [employee-attendance-system-omega.vercel.app](https://employee-attendance-system-omega.vercel.app/)

---

## 🔑 Demo Credentials

Use the pre-configured mock accounts below to explore both role views immediately:

| Role | Login Email | Dashboard View |
| :--- | :--- | :--- |
| **Employee** | `employee@example.com` | Personal Dashboard (Check-in/out, Attendance History & Profile) |
| **Manager** | `manager@example.com` | Manager Dashboard (Team KPIs, Employee Filtering & Reports) |

---

## ✨ Key Features

* **Role-Based Authentication:** Separate entry flows and route guards for Employee and Manager workspaces.
* **Employee Workspace:** One-click daily check-in/check-out status tracking, personal attendance logs, and profile overview.
* **Manager Workspace:** Team-wide attendance KPIs, employee-level status filtering, and calendar/reporting views.
* **Pre-Seeded Sample Data:** Ships with embedded attendance records and team statistics so all charts and tables work out of the box.

---

## 🛠️ Tech Stack

* **Frontend:** React.js (Functional Components, Hooks), React Router DOM, Tailwind CSS
* **Backend Blueprint:** Node.js, Express.js, Mongoose / MongoDB Schemas
* **State & Persistence:** Client-side `localStorage` + Mock REST API Specification

---

## 🏗️ Architecture & Data Strategy

To deliver a complete, interactive frontend experience alongside a documented backend contract within a 24-hour build window:

* **Frontend (`/src`):** Uses client-side `localStorage` pre-populated with realistic seed data to handle mock authentication, live check-in/check-out toggles, and history filtering without external latency.
* **Backend (`/backend`):** Contains a complete Express.js and Mongoose schema blueprint (`index.js`) defining the REST endpoints and database models for seamless transition to a live MongoDB cluster.

---

## 📸 Screenshots

| Authentication Screen | Employee Dashboard |
| :---: | :---: |
| <img width="462" height="578" alt="Screenshot 2026-12-12 191755" src="https://github.com/user-attachments/assets/b6b33961-9d7d-4283-8d7c-16e1964c1cdc" />
|<img width="995" height="568" alt="Screenshot 2026-12-12 191721" src="https://github.com/user-attachments/assets/dd18a0f1-42ad-4abc-855a-ae522436ad80" />
 |

| Manager KPI Dashboard | Team Attendance & Reports |
| :---: | :---: |
| <img width="1022" height="521" alt="Screenshot 2026-12-12 191833" src="https://github.com/user-attachments/assets/976af851-2d06-4cfb-928f-fbf14a959529" />
 | <img width="958" height="572" alt="Screenshot 2026-12-12 191842" src="https://github.com/user-attachments/assets/aa0ea26c-fdd3-4ec7-b2cf-45b29bede8cf" />
 |

---

## ⚙️ Local Setup & Installation

### 1. Clone the Repository
```bash
git clone [https://github.com/Bhavyaprem777/Employee-Attendance-System.git](https://github.com/Bhavyaprem777/Employee-Attendance-System.git)
cd Employee-Attendance-System
**2. Run the Frontend**
npm install
npm start

