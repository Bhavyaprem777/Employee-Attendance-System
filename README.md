                                  🚀  EMPLOYEE ATTENDANCE TRACKING SYSTEM (EATS)
EATS is a full-stack, two-sided dashboard application designed to manage and monitor employee attendance in real-time. It provides distinct, role-based views for both Employees (personal tracking) and Managers (team overview and analytics).
Role             Login Email (Mock),                     View
Employee         employee@example.com,           "Personal Dashboard (Check-in/out, History)"
Manager          manager@example.com,            "Manager Dashboard (Team KPIs, Filtering, Reporting)"

💻 Technical Stack
Frontend: React.js (Functional Components, Hooks), React Router DOM
Styling: Tailwind CSS (for rapid, utility-first styling and responsive design)
Architecture Blueprint (Backend): Node.js, Express.js
Database Modeling: Mongoose/MongoDB Schemas (for architectural clarity)
Data Persistence: Client-side localStorage (See the Architecture Note below)

💡 Architecture & Data Strategy
❗ Critical Note on Technical Strategy (24-Hour Deadline)
This project successfully separates the Frontend and Backend into distinct directories. However, to ensure all core deliverables were met and the complete UI/UX was functional within the limited timeframe, a strategic compromise was made on live data persistence:

Backend (/backend): The directory contains a complete API specification blueprint (index.js). This file defines all necessary Express routes and Mongoose Schemas but returns mock data (from a JS object) instead of connecting to a live MongoDB instance.

Frontend (/src): The application uses client-side localStorage to simulate user authentication, real-time check-in/out status, and attendance history.

This strategy ensures the project demonstrates complete architectural competence while delivering a fully functional front-end experience.

⚙️ Setup and Running Instructions
1. Clone the Repository
git clone <YOUR_REPO_URL>
cd employee-attendance-system

2. Frontend Setup (React)The frontend application provides the live, working interface.Bash# Navigate to the root directory
npm install
# Start the React development server
npm start
# Application runs at: http://localhost:3000

3. Backend Setup (Mock API Blueprint)This server defines the API contract and returns mock data on port 5000.Bash# Navigate to the backend directory
cd backend
# Install Node/Express dependencies
npm install
# Start the mock API server
node index.js
# Server runs at: http://localhost:5000
Note: The running frontend does not make calls to this local backend, but the server running proves the architecture is sound.

🔑 Environment Variables (.env.example)
While the application runs without a database, a production backend would require these variables.

backend/.env.example
# MongoDB Connection String (Required for a LIVE connection)
MONGODB_URI="mongodb+srv://user:password@clustername/attendance_db" 

# Server Port
PORT=5000 

# JWT Secret for Auth Tokens
JWT_SECRET="YOUR_SECURE_SECRET_KEY_HERE"

📊 Seed Data & Sample Users
The application is immediately functional upon running due to embedded sample data:

User Authentication: Use the mock emails listed at the top for testing login flow.

Attendance History/Stats: All sample attendance data and aggregated statistics (for both Employee and Manager dashboards) are embedded within the frontend's local storage management logic and the backend's mockData object.

🖼️ Screenshots
The full set of screenshots are stored in the dedicated /images directory.

1. Authentication Screen
The entry point for both Employee and Manager roles.

2. Employee Dashboard & Core Functionality
This combines the main dashboard view with the essential attendance actions (Mark Attendance).

3. Employee History/Profile
The detailed view of personal attendance records.

4. Manager Dashboard (Key Performance Indicators)
The primary overview for the manager showing team statistics.

5. All Employees Attendance
Detailed listing and filtering of the entire team's attendance.

6. Manager Team Tools
View demonstrating the Team Calendar or Reports interface, highlighting management capabilities.