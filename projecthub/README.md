# ProjectHub - Academic Project Management Platform

A modern, full-stack academic project management platform built to match Figma design specifications. ProjectHub enables students to submit capstone proposals, track milestone progress, collaborate with team members, and upload deliverables, while empowering faculty guides to review, evaluate, score, and approve projects.

---

## 📸 Key Features & Figma Design Implementation

- **Exact Design Fidelity**: Custom deep purple geometric tech mesh styling (`#15082d` to `#2e135f`), Plus Jakarta Sans typography, card elevated shadows, and responsive layouts matching every Figma screenshot.
- **Role-Based Authentication**:
  - Segmented toggle tab for **Student** and **Faculty / Guide** logins.
  - Interactive **Google Sign-In** simulation.
  - Student registration, password visibility toggles, and forgot password flow.
  - Secure JWT authentication with `bcryptjs` password hashing.
- **Student Dashboard**:
  - 4 Dynamic Stat Cards: *Active Projects (02)*, *Pending Reviews (01)*, *Feedback Received (03)*, *Team Members (04)*.
  - Current Project Card: "Smart Campus Navigation" with *Under Review* badge, team/guide metadata, 80% progress bar, and 5-step milestone stepper (*Team Created*, *Proposal Submitted*, *Docs Uploaded*, *Faculty Review*, *Final Approval*).
  - Upcoming Deadlines & Recent Activity live timeline.
  - Proposal submission modal with category, objectives, and interactive tech stack tag picker.
- **Faculty Dashboard**:
  - 4 Dynamic Stat Cards: *Assigned Projects (12)*, *Pending Reviews (04)*, *Approved Projects (06)*, *Changes Required (02)*.
  - Recent Submissions table with live search and status filters (*Pending Review*, *Approved*, *Changes Requested*).
  - Supervision Overview with 60% evaluation completion progress bar.
  - Interactive Faculty Review Modal with approval decision, comments, and 1–5 rubric sliders.
- **Team Collaboration & Documents**:
  - Team members grid with roles, email addresses, and team invite codes (`INNOVATE-2026`).
  - Document repository with upload dropzone and download/delete controls.
  - Notification drawer with unread counter and 1-click "Mark all as read".

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide React, Axios, Canvas Confetti |
| **Backend** | Node.js, Express.js, Mongoose, JSON Web Tokens (JWT), Bcrypt.js, Multer |
| **Database** | MongoDB (with seamless fallback to embedded `mongodb-memory-server` if local MongoDB is not running) |

---

## 🔑 Demo Credentials

| Role | Account / Persona | Email | Password |
| :--- | :--- | :--- | :--- |
| **Student** | Alex Johnson | `student@university.edu` | `password123` |
| **Faculty / Guide** | Dr. Priya Sharma | `faculty@university.edu` | `password123` |

> You can register with any valid email address. To sign in with a new email, create an account first; existing accounts still require their password.
> To switch between student and faculty views, sign out and sign back in using the corresponding role tab.

---

## 🚀 VS Code & Local Setup Instructions

### 1. Open the Project in VS Code
Open your terminal and launch VS Code at the project root:
```bash
code /Users/ambrishdhanveeb/.gemini/antigravity-ide/scratch/projecthub
```

### 2. Backend Setup
1. Open a terminal in VS Code:
   ```bash
   cd backend
   ```
2. Verify or create `.env`:
   ```bash
   cp .env.example .env
   ```
   *(Default port is set to `5001` to prevent macOS Control Center port 5000 collisions).*
3. Dependencies are already installed. Start the backend:
   ```bash
   npm start
   ```
   *The backend will connect to MongoDB, automatically seed the initial users, teams, proposals, and milestones, and listen on `http://localhost:5001`.*

### 3. Frontend Setup
1. Open a second terminal split in VS Code:
   ```bash
   cd frontend
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

---

## 📡 REST API Reference

### Authentication (`/api/auth`)
- `POST /api/auth/login`: Authenticate email, password, and role.
- `POST /api/auth/register`: Register a new student account.
- `POST /api/auth/google`: Google OAuth / 1-tap sign-in.
- `POST /api/auth/forgot-password`: Password reset request.
- `GET /api/auth/me`: Get current logged-in profile (Protected).
- `PUT /api/auth/profile`: Update user profile and bio (Protected).

### Dashboard (`/api/dashboard`)
- `GET /api/dashboard/stats`: Aggregates dynamic metrics, current project, upcoming deadlines, recent submissions, and activities based on user role (Protected).

### Projects (`/api/projects`)
- `GET /api/projects`: List projects with search and status query filters (Protected).
- `GET /api/projects/:id`: Get full project details with milestones, team, and reviews (Protected).
- `POST /api/projects`: Submit a new project proposal (Protected).
- `POST /api/projects/:id/review`: Faculty evaluation, rubric scoring, and status approval (Faculty Only).
- `PATCH /api/projects/:id/milestones`: Update milestone completion status (Protected).

### Teams (`/api/teams`)
- `GET /api/teams`: Retrieve teams associated with the current user (Protected).
- `POST /api/teams/:id/members`: Add a new teammate to the project team (Protected).

### Documents (`/api/documents`)
- `GET /api/documents`: List uploaded deliverable files (Protected).
- `POST /api/documents/upload`: Multipart upload for SRS, proposals, and presentations (Protected).
- `DELETE /api/documents/:id`: Delete an uploaded document (Protected).

### Notifications (`/api/notifications`)
- `GET /api/notifications`: Retrieve user notifications and unread counter (Protected).
- `PATCH /api/notifications/:id/read`: Mark notification(s) as read (Protected).

---

## 📁 Directory Structure

```
projecthub/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection & memory-server fallback
│   │   ├── controllers/
│   │   │   ├── authController.js     # JWT auth & Google sign-in
│   │   │   ├── dashboardController.js# Real-time stats aggregation
│   │   │   ├── documentController.js # File upload & management
│   │   │   ├── notificationController.js
│   │   │   ├── projectController.js  # Proposals, reviews, milestones
│   │   │   └── teamController.js     # Team members & invite codes
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js     # Protect & role authorization
│   │   │   └── uploadMiddleware.js   # Multer file handler
│   │   ├── models/
│   │   │   ├── Activity.js
│   │   │   ├── Deadline.js
│   │   │   ├── Document.js
│   │   │   ├── Notification.js
│   │   │   ├── Project.js
│   │   │   ├── Review.js
│   │   │   ├── Team.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   ├── documentRoutes.js
│   │   │   ├── notificationRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── reviewRoutes.js
│   │   │   └── teamRoutes.js
│   │   ├── scripts/
│   │   │   └── seed.js               # Auto-seed initial academic dataset
│   │   └── server.js                 # Express server entry point
│   ├── uploads/                      # Project deliverables storage
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── assets/                   # Avatars and tech illustrations
│   ├── src/
│   │   ├── components/
│   │   │   ├── CurrentProjectCard.jsx
│   │   │   ├── FacultyReviewModal.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── NewProjectModal.jsx
│   │   │   ├── NotificationDrawer.jsx
│   │   │   ├── ProjectDetailModal.jsx
│   │   │   ├── RecentActivity.jsx
│   │   │   ├── RecentSubmissionsTable.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatCards.jsx
│   │   │   ├── SupervisionOverview.jsx
│   │   │   └── UpcomingDeadlines.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # State management & role switcher
│   │   ├── pages/
│   │   │   ├── DocumentsPage.jsx
│   │   │   ├── FacultyDashboard.jsx
│   │   │   ├── FeedbackPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ProjectsPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── SettingsPage.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   └── TeamsPage.jsx
│   │   ├── services/
│   │   │   └── api.js                # Axios client & endpoints
│   │   ├── App.jsx
│   │   ├── index.css                 # Custom geometric mesh & gradients
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```
